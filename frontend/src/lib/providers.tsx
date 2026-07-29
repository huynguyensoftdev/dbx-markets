"use client";

import { WagmiProvider, createConfig, http } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RainbowKitProvider,
  connectorsForWallets,
} from "@rainbow-me/rainbowkit";
import {
  metaMaskWallet,
  rainbowWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";
import { defineChain } from "viem";

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "YOUR_PROJECT_ID";

const anvilChain = defineChain({
  id: 31337,
  name: "Anvil",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: [process.env.NEXT_PUBLIC_ANVIL_RPC || "http://127.0.0.1:8545"] },
  },
});

const modeTestnet = defineChain({
  id: 919,
  name: "Mode Testnet",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: [process.env.NEXT_PUBLIC_TESTNET_RPC || "https://sepolia.mode.network"] },
  },
});

const modeMainnet = defineChain({
  id: 34443,
  name: "Mode Mainnet",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: [process.env.NEXT_PUBLIC_MAINNET_RPC || "https://mainnet.mode.network"] },
  },
});

const chainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 31337;

let chains: readonly [typeof anvilChain] | readonly [typeof modeTestnet, typeof modeMainnet] | readonly [typeof modeMainnet];

if (chainId === 919) {
  chains = [modeTestnet, modeMainnet] as const;
} else if (chainId === 34443) {
  chains = [modeMainnet] as const;
} else {
  chains = [anvilChain] as const;
}

const connectors = connectorsForWallets(
  [
    {
      groupName: "Recommended",
      wallets: [metaMaskWallet, rainbowWallet, walletConnectWallet],
    },
  ],
  { appName: "DBX Markets", projectId },
);

const transports = chains.reduce(
  (acc, chain) => ({ ...acc, [chain.id]: http() }),
  {} as Record<number, ReturnType<typeof http>>,
);

const config = createConfig({
  connectors,
  chains,
  transports,
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>{children}</RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
