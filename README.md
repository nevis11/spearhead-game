# Spearhead Game with Aptos NFT Integration

This project integrates the Spearhead game with Aptos blockchain for NFT minting.

## Prerequisites

1. Node.js and npm installed
2. Aptos CLI installed
3. Petra wallet browser extension

## Setup Instructions

### 1. Install Dependencies

```bash
cd client
npm install
```

### 2. Fund Your Account

Run the account creation script to generate a new account:

```bash
cd client
npm run create-account
```

This will output an account address and private key. Fund this account using the Aptos faucet:
https://aptos.dev/en/network/faucet

### 3. Deploy Contracts

Follow the deployment guide in [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) to deploy the Move contracts to the Aptos testnet.

### 4. Update Environment Variables

After deploying the contracts, update the [.env](client/.env) file with the correct module address.

### 5. Run the Game

```bash
cd client
npm run dev
```

## Game Features

- Connect your Petra wallet to play
- Open chests to mint NFTs of the items you find
- Defeat the boss to mint special NFT rewards
- All NFTs are stored on the Aptos blockchain

## Smart Contracts

### 1. Dungeon NFT Contract
Located in [client/aptos-nft](client/aptos-nft), this contract handles minting of dungeon items as NFTs.

### 2. Escrow Contract
Located in [move-contracts](move-contracts), this contract handles secure payments for game access.

### 3. Naming Registry Contract
Also in [move-contracts](move-contracts), this contract allows players to register names on-chain.

## Troubleshooting

If you encounter the "Module not found" error:
1. Make sure you've deployed all contracts using the deployment guide
2. Verify that the VITE_MODULE_ADDRESS in the .env file matches your deployed contract address
3. Check that your account has sufficient testnet APT for transactions

## Development

The game integrates with the Aptos blockchain through:
- Wallet connection using @aptos-labs/wallet-adapter-react
- Transaction signing and submission through the wallet
- NFT minting using custom Move contracts
- Event handling for successful transactions