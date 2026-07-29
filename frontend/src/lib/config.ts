export const APP_CONFIG = {
  appName: "Mode AI Agent Hub",
  appDescription: "Browse, register, and manage ERC-8004 AI agents",
  anvilRpc: process.env.NEXT_PUBLIC_ANVIL_RPC || "http://127.0.0.1:8545",
  chainId: Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 31337,
} as const;
