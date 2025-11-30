# Contract Deployment Instructions

## Prerequisites
1. Fund your account using the Aptos faucet: https://aptos.dev/en/network/faucet
2. Account address: 0x1210e4847100360513a8e951154f8417c8c4093afc94cc8fed57b46891d23ee6

## Deployment Steps

### 1. Deploy Spearhead Contracts (Escrow and Naming Registry)
```bash
cd c:\Users\Nevis\hacks\hacker\spearhead\move-contracts
aptos move publish --named-addresses spearhead=0x1210e4847100360513a8e951154f8417c8c4093afc94cc8fed57b46891d23ee6
```

### 2. Deploy Dungeon NFT Contract
```bash
cd c:\Users\Nevis\hacks\hacker\spearhead\client\aptos-nft
aptos move publish --named-addresses dungeon_nft=0x1210e4847100360513a8e951154f8417c8c4093afc94cc8fed57b46891d23ee6
```

## Verification
After deployment, verify at:
https://explorer.aptoslabs.com/account/0x1210e4847100360513a8e951154f8417c8c4093afc94cc8fed57b46891d23ee6/modules?network=testnet

## Testing
1. Restart the development server: npm run dev
2. Open the game in your browser
3. Connect your Petra wallet
4. Test NFT minting by opening chests