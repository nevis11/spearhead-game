# Contract Deployment Guide

## Current Module Address
Your current module address is:
```
0x01387617d55197d9843ee0aa803c22314811fa6635daefb33561e5970b11a629
```

## Prerequisites
1. Fund your account using the Aptos faucet: https://aptos.dev/en/network/faucet
2. Enter the address above to receive testnet APT

## Deployment Steps

### 1. Initialize Aptos CLI (if not already done)
```bash
aptos init --network testnet
```

### 2. Deploy Dungeon NFT Contract
```bash
cd c:\Users\Nevis\hacks\hacker\spearhead\client\aptos-nft
aptos move publish --named-addresses dungeon_nft=0x01387617d55197d9843ee0aa803c22314811fa6635daefb33561e5970b11a629
```

### 3. Deploy Spearhead Contracts (if needed)
```bash
cd c:\Users\Nevis\hacks\hacker\spearhead\move-contracts
aptos move publish --named-addresses spearhead=0x01387617d55197d9843ee0aa803c22314811fa6635daefb33561e5970b11a629
```

## Verification
After deployment, verify at:
https://explorer.aptoslabs.com/account/0x01387617d55197d9843ee0aa803c22314811fa6635daefb33561e5970b11a629/modules?network=testnet

## Testing
1. Restart the development server: npm run dev
2. Open the game in your browser
3. Connect your Petra wallet
4. Test NFT minting by opening chests