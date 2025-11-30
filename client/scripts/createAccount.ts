import { Account, Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";

async function createAccount() {
  // Initialize Aptos client
  const aptosConfig = new AptosConfig({ network: Network.TESTNET });
  const aptos = new Aptos(aptosConfig);

  // Generate a new account
  const account = Account.generate();
  
  console.log("New Account Generated:");
  console.log("Address:", account.accountAddress.toString());
  console.log("Public Key:", account.publicKey.toString());
  console.log("\nTo fund this account:");
  console.log("1. Go to the Aptos faucet: https://aptos.dev/en/network/faucet");
  console.log("2. Enter the address above to receive testnet APT");
  
  // Save to .env file format
  console.log("\nAdd this to your .env file:");
  console.log(`VITE_MODULE_ADDRESS=${account.accountAddress.toString()}`);
  console.log(`VITE_ACCOUNT_PRIVATE_KEY=${account.privateKey.toString()}`);
}

createAccount().catch(console.error);