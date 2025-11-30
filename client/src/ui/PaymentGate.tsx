import { useEffect, useMemo, useState } from 'react'
import { useWallet } from '@aptos-labs/wallet-adapter-react'
import { InputTransactionData } from '@aptos-labs/wallet-adapter-core'
import type Phaser from 'phaser'
import { SCENE_KEYS } from '../game/scenes/scene-keys'

function getEnv(name: string) {
  return (import.meta as any).env?.[name]
}

function getMasterAddress(): string | undefined {
  // Vite exposes only VITE_ vars; also read non-prefixed as a fallback if injected elsewhere
  return getEnv('VITE_MASTER_WALLET_ADDRESS') || getEnv('MASTER_WALLET_ADDRESS')
}

export default function PaymentGate() {
  const { account, connected, signAndSubmitTransaction } = useWallet()
  const [show, setShow] = useState(false)
  const [txHash, setTxHash] = useState<string | undefined>()
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const master = import.meta.env?.VITE_MASTER_WALLET_ADDRESS as string | undefined

  const pauseGame = useMemo(() => {
    return () => {
      const game = (window as any).__phaserGame as Phaser.Game | undefined
      const scene = game?.scene?.getScene(SCENE_KEYS.GAME_SCENE as any)
      scene?.scene.pause()
    }
  }, [])

  const resumeGame = useMemo(() => {
    return () => {
      const game = (window as any).__phaserGame as Phaser.Game | undefined
      const scene = game?.scene?.getScene(SCENE_KEYS.GAME_SCENE as any)
      scene?.scene.resume()
    }
  }, [])

  useEffect(() => {
    // Verbose logs to help diagnose why the gate may not be visible
    console.debug('[PaymentGate] connected=', connected, 'master=', master)
    if (connected) {
      // Show even if master is missing, but surface an inline config error
      setShow(true)
      pauseGame()
    } else {
      setShow(false)
      resumeGame()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connected, master])

  const pay = async () => {
    if (!master) {
      setError('Master wallet address is not configured')
      return
    }
    if (!account) {
      setError('Wallet not connected')
      return
    }
    setError(null)
    setIsPending(true)
    try {
      // Amount: 0.1 APT
      const transaction: InputTransactionData = {
        data: {
          function: "0x1::aptos_account::transfer",
          typeArguments: [],
          functionArguments: [master, 100000000], // 0.1 APT in octas
        }
      };
      
      const response = await signAndSubmitTransaction(transaction);
      setTxHash(response.hash);
      
      // Wait for transaction confirmation
      // In a real implementation, you'd want to poll for transaction status
      setTimeout(() => {
        setShow(false);
        setError(null);
        resumeGame();
        setIsPending(false);
      }, 2000);
    } catch (e: any) {
      setError(e?.message || 'Payment failed')
      setIsPending(false)
    }
  }

  if (!show) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        zIndex: 70,
        padding: 16,
      }}
    >
      <div
        role="dialog"
        aria-modal
        aria-label="Pay to play"
        style={{
          width: 480,
          maxWidth: '100%',
          borderRadius: 14,
          padding: 2,
          background:
            'linear-gradient(135deg, rgba(99,102,241,0.9), rgba(16,185,129,0.9), rgba(59,130,246,0.9))',
          boxShadow: '0 20px 60px rgba(0,0,0,0.55), inset 0 0 20px rgba(255,255,255,0.05)',
        }}
      >
        <div
          style={{
            borderRadius: 12,
            background: 'radial-gradient(120% 120% at 0% 0%, #0b1220 0%, #0b1220 40%, #0a1120 100%)',
            border: '1px solid rgba(148,163,184,0.25)',
            color: '#e5e7eb',
            padding: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div
              aria-hidden
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                background: 'linear-gradient(135deg, #22c55e, #06b6d4)',
                boxShadow: '0 4px 16px rgba(6,182,212,0.35)',
                display: 'grid',
                placeItems: 'center',
                color: '#0b1220',
                fontWeight: 800,
              }}
            >
              💎
            </div>
            <div style={{ fontFamily: 'Press Start 2P, monospace', fontSize: 13, letterSpacing: 0.3 }}>
              Pay to Play
            </div>
          </div>

          <div style={{ fontFamily: 'Press Start 2P, monospace', fontSize: 11, opacity: 0.9, lineHeight: 1.7, marginBottom: 16 }}>
            Send <strong>0.1 APT</strong> to unlock the game.
          </div>

          <div style={{ fontFamily: 'monospace', fontSize: 11, opacity: 0.8, marginBottom: 18 }}>
            Recipient: {master || 'N/A'}
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button
              onClick={pay}
              disabled={isPending}
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                border: '1px solid rgba(148,163,184,0.25)',
                background: 'linear-gradient(180deg, rgba(30,41,59,0.95), rgba(15,23,42,0.95))',
                color: '#e5e7eb',
                fontFamily: 'Press Start 2P, monospace',
                fontSize: 11,
                cursor: 'pointer',
              }}
            >
              {isPending ? 'Confirm in wallet...' : 'Pay 0.1 APT'}
            </button>

            {txHash && (
              <div style={{ fontFamily: 'monospace', fontSize: 11, opacity: 0.85 }}>
                Tx: {txHash.slice(0, 10)}…
              </div>
            )}
          </div>

          {error && (
            <div style={{ marginTop: 10, color: '#fca5a5', fontFamily: 'monospace', fontSize: 12 }}>{error}</div>
          )}
        </div>
      </div>
    </div>
  )
}
