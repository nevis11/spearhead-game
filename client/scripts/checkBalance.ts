import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";

async function checkAccountBalance() {
  try {
    // Initialize Aptos client
    const aptosConfig = new AptosConfig({ network: Network.TESTNET });
    const aptos = new Aptos(aptosConfig);
    
    // Account address
    const accountAddress = "0x01387617d55197d9843ee0aa803c22314811fa6635daefb33561e5970b11a629";
    
    console.log("Checking account balance for:", accountAddress);
    
    try {
      // Get account balance
      const resources = await aptos.getAccountResources({ accountAddress });
      const aptosCoinResource = resources.find((r) => r.type === "0x1::coin::CoinStore<0x1::aptos_coin::AptosCoin>");
      
      if (aptosCoinResource) {
        const balance = (aptosCoinResource.data as any).coin.value;
        console.log("Account balance:", balance, "APT");
        
        if (parseInt(balance) > 0) {
          console.log("✅ Account is funded and ready for contract deployment!");
          console.log("\nNext steps:");
          console.log("1. Deploy spearhead contracts:");
          console.log("   cd move-contracts");
          console.log("   aptos move publish --named-addresses spearhead=" + accountAddress);
          console.log("2. Deploy dungeon NFT contracts:");
          console.log("   cd client/aptos-nft");
          console.log("   aptos move publish --named-addresses dungeon_nft=" + accountAddress);
        } else {
          console.log("❌ Account has zero balance. Please fund it using the Aptos faucet:");
          console.log("https://aptos.dev/en/network/faucet");
        }
      } else {
        console.log("Account has no APT coins. Please fund it using the Aptos faucet:");
        console.log("https://aptos.dev/en/network/faucet");
      }
    } catch (error) {
      console.log("Account may not exist on chain yet or has no transactions");
      console.log("Please fund it using the Aptos faucet:");
      console.log("https://aptos.dev/en/network/faucet");
    }
    
  } catch (error) {
    console.error("Error checking account balance:", error);
  }
}

checkAccountBalance().catch(console.error);