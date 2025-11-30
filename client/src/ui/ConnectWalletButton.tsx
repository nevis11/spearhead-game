import { useWallet } from "@aptos-labs/wallet-adapter-react";

export default function ConnectWalletButton() {
  const { connected, account, connect, disconnect } = useWallet();

  const handleConnect = async () => {
    try {
      await connect();
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  };

  if (connected && account) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #6e40aa, #40a9ff)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: 12
        }}>
          {account?.ansName ? account.ansName[0].toUpperCase() : 'A'}
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          borderRadius: 8,
          padding: '6px 12px',
          fontSize: 12,
          fontFamily: 'monospace'
        }}>
          {account?.ansName || `${account?.address?.slice(0, 6)}...${account?.address?.slice(-4)}`}
        </div>
        <button
          onClick={() => disconnect()}
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 6,
            color: 'white',
            padding: '4px 8px',
            fontSize: 11,
            cursor: 'pointer'
          }}
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      style={{
        background: 'linear-gradient(135deg, #6e40aa, #40a9ff)',
        border: 'none',
        borderRadius: 6,
        color: 'white',
        padding: '8px 16px',
        fontSize: 12,
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
      }}
    >
      Connect Wallet
    </button>
  );
}