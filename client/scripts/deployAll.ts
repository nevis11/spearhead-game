import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";

async function deployContracts() {
  try {
    console.log("Starting contract deployment...");
    
    // Initialize Aptos client
    const aptosConfig = new AptosConfig({ network: Network.TESTNET });
    const aptos = new Aptos(aptosConfig);
    
    // Get account from environment variables
    const moduleAddress = "0x01387617d55197d9843ee0aa803c22314811fa6635daefb33561e5970b11a629";
    console.log("Using module address:", moduleAddress);
    
    // Check if account exists and has balance
    try {
      const accountInfo = await aptos.getAccountInfo({ accountAddress: moduleAddress });
      console.log("Account info:", accountInfo);
    } catch (error) {
      console.log("Account may not exist on chain yet or has no transactions");
    }
    
    console.log("\n=== Contracts to Deploy ===");
    
    // Show what contracts will be deployed
    console.log("Spearhead contracts (escrow and naming registry) will be deployed from move-contracts directory");
    console.log("Dungeon NFT contracts will be deployed from client/aptos-nft directory");
    
    console.log("\n=== Deployment Instructions ===");
    console.log("To deploy these contracts:");
    console.log("1. Make sure your account is funded with testnet APT");
    console.log("2. Install the Aptos CLI: npm install -g @aptos-labs/aptos-cli");
    console.log("3. Deploy spearhead contracts:");
    console.log("   cd move-contracts");
    console.log("   aptos move publish --named-addresses spearhead=" + moduleAddress);
    console.log("4. Deploy dungeon NFT contracts:");
    console.log("   cd client/aptos-nft");
    console.log("   aptos move publish --named-addresses dungeon_nft=" + moduleAddress);
    
    console.log("\nAfter deployment, verify at:");
    console.log("https://explorer.aptoslabs.com/account/" + moduleAddress + "/modules?network=testnet");
    
  } catch (error) {
    console.error("Error in deployment script:", error);
  }
}

deployContracts().catch(console.error);