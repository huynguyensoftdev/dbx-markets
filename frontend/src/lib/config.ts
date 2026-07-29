export const APP_CONFIG = {
  appName: "DBX Markets",
  appDescription: "Discover & Verify AI Agents on Mode Network",
  anvilRpc: process.env.NEXT_PUBLIC_ANVIL_RPC || "http://127.0.0.1:8545",
  chainId: Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 31337,
} as const;
