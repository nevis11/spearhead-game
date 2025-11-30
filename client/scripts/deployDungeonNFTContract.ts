import { Account, Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";

async function deployDungeonNFTContract() {
  try {
    // Initialize Aptos client
    const aptosConfig = new AptosConfig({ network: Network.TESTNET });
    const aptos = new Aptos(aptosConfig);

    // For now, we'll just show the deployment instructions since the Aptos TS SDK
    // doesn't have a direct equivalent to the CLI's publish command
    console.log("\n=== Deployment Instructions ===");
    console.log("To deploy the dungeon_nft contract:");
    console.log("1. Make sure you have the Aptos CLI installed");
    console.log("2. Make sure your account is funded with testnet APT");
    console.log("3. Run this command from the client directory:");
    console.log("   aptos move publish --package-dir aptos-nft --named-addresses dungeon_nft=default");

    console.log("\nAfter deployment, update your .env file with the contract address");
  } catch (error) {
    console.error("Error in deployment script:", error);
  }
}

deployDungeonNFTContract().catch(console.error);