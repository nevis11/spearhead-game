# Spearhead Move Contracts

This directory contains the Move smart contracts for the Spearhead game, migrated from the original Solidity contracts.

## Contracts

### 1. Naming Registry (`naming_registry.move`)

Equivalent to the Solidity `NamingRegistry.sol` contract.

Features:
- Allows users to register names
- Stores name mappings on-chain
- Emits events when names are set

### 2. Escrow (`escrow.move`)

Equivalent to the Solidity `Escrow.sol` contract.

Features:
- Creates escrow deals between payer and payee
- Handles fund deposits and releases
- Supports refunds
- Prevents reentrancy attacks
- Emits events for all major actions

## Testing

To test the contracts locally:

```bash
cd move-contracts
aptos move test
```

## Deployment

To deploy these contracts:

1. Ensure you have the Aptos CLI installed
2. Fund your account with testnet APT
3. Run the deployment script:

```bash
cd client
npm run aptos:deploy
```

## Environment Variables

After deployment, update the `.env` file in the client directory with the deployed module address:

```
VITE_MODULE_ADDRESS=0xYOUR_DEPLOYED_ADDRESS
```