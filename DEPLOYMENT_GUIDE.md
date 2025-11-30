# Aptos Contract Deployment Guide

This guide will help you deploy the Move contracts to the Aptos testnet manually.

## Prerequisites

1. You need to have the Aptos CLI installed
2. You need to have an account with testnet APT

## Step 1: Fund Your Account

1. Go to the Aptos faucet: https://aptos.dev/en/network/faucet
2. Enter this address to receive testnet APT:
   ```
   0x1210e4847100360513a8e951154f8417c8c4093afc94cc8fed57b46891d23ee6
   ```

## Step 2: Deploy the Spearhead Contracts (Escrow and Naming Registry)

From the root directory of the project, run:

```bash
cd move-contracts
aptos move publish --named-addresses spearhead=0x1210e4847100360513a8e951154f8417c8c4093afc94cc8fed57b46891d23ee6
```

## Step 3: Deploy the Dungeon NFT Contract

From the root directory of the project, run:

```bash
cd client/aptos-nft
aptos move publish --named-addresses dungeon_nft=0x1210e4847100360513a8e951154f8417c8c4093afc94cc8fed57b46891d23ee6
```

## Step 4: Verify Deployment

After deployment, you can verify that the contracts are deployed by checking:
- https://explorer.aptoslabs.com/account/0x1210e4847100360513a8e951154f8417c8c4093afc94cc8fed57b46891d23ee6/modules?network=testnet

## Troubleshooting

If you encounter any issues:
1. Make sure your account is funded with testnet APT
2. Check that the Aptos CLI is properly installed
3. Verify that you're using the correct account address
4. Ensure you have a stable internet connection

## Testing the Deployment

After deploying the contracts, you can test the game functionality:
1. Start the development server: `npm run dev`
2. Open the game in your browser
3. Connect your Petra wallet
4. Open chests to mint NFTs
5. Defeat the boss to mint special NFT rewards