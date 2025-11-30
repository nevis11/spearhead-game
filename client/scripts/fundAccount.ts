import { Aptos, AptosConfig, Network, Account } from "@aptos-labs/ts-sdk";

async function fundAccount() {
  console.log("To fund your account:");
  console.log("1. Visit the Aptos faucet: https://aptos.dev/en/network/faucet");
  console.log("2. Enter your account address to receive testnet APT");
  console.log("\nYour account address is:");
  console.log("0xcefcaabba9f154c17ca6e1d44bf059afe25584e9ee4fde9ef0eab83d1ac18ecb");
}

fundAccount().catch(console.error);