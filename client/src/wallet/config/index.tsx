import { AptosWalletAdapterProvider } from "@aptos-labs/wallet-adapter-react";
import { Network, Aptos, AptosConfig } from "@aptos-labs/ts-sdk";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from 'react';

// 0. Setup queryClient
const queryClient = new QueryClient();

// 1. Set up Aptos client
const aptos = new Aptos(new AptosConfig({
  network: Network.TESTNET, // Using Aptos testnet
}));

// 2. Wallet adapters - empty array means auto-discovery
const wallets: any[] = [];

export { aptos };

export function AppKitProvider({ children }: { children: React.ReactNode }) {
  return (
    <AptosWalletAdapterProvider plugins={wallets} autoConnect={true}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </AptosWalletAdapterProvider>
  );
}