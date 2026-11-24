/**
 * FrankenPay — Multi-Chain Payment Configuration
 * Supported chains and their contract addresses / RPC endpoints
 */

export type ChainId = "ethereum" | "base" | "polygon" | "near" | "solana" | "stripe";

export interface ChainConfig {
  id: ChainId;
  name: string;
  type: "evm" | "near" | "solana" | "fiat";
  color: string;
  rpcUrl: string;
  chainId?: number;
  usdc?: string;         // USDC contract address
  decimals: number;       // USDC decimals
  explorerUrl: string;
  nativeSymbol: string;
  nativeDecimals: number;
  icon: string;           // emoji for now, replace with SVG later
}

export const CHAINS: Record<ChainId, ChainConfig> = {
  stripe: {
    id: "stripe",
    name: "Card / Bank",
    type: "fiat",
    color: "#F4F4F6",
    rpcUrl: "",
    decimals: 2,
    explorerUrl: "https://dashboard.stripe.com",
    nativeSymbol: "USD",
    nativeDecimals: 2,
    icon: "💳",
  },
  ethereum: {
    id: "ethereum",
    name: "Ethereum",
    type: "evm",
    color: "#627EEA",
    rpcUrl: "https://eth.llamarpc.com",
    chainId: 1,
    usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    decimals: 6,
    explorerUrl: "https://etherscan.io",
    nativeSymbol: "ETH",
    nativeDecimals: 18,
    icon: "⟠",
  },
  base: {
    id: "base",
    name: "Base",
    type: "evm",
    color: "#0052FF",
    rpcUrl: "https://mainnet.base.org",
    chainId: 8453,
    usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    decimals: 6,
    explorerUrl: "https://basescan.org",
    nativeSymbol: "ETH",
    nativeDecimals: 18,
    icon: "🔵",
  },
  polygon: {
    id: "polygon",
    name: "Polygon",
    type: "evm",
    color: "#8247E5",
    rpcUrl: "https://polygon-rpc.com",
    chainId: 137,
    usdc: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
    decimals: 6,
    explorerUrl: "https://polygonscan.com",
    nativeSymbol: "MATIC",
    nativeDecimals: 18,
    icon: "🟣",
  },
  near: {
    id: "near",
    name: "NEAR",
    type: "near",
    color: "#00C1DE",
    rpcUrl: "https://rpc.mainnet.near.org",
    usdc: "usdc.near",
    decimals: 6,
    explorerUrl: "https://nearblocks.io",
    nativeSymbol: "NEAR",
    nativeDecimals: 24,
    icon: "Ⓝ",
  },
  solana: {
    id: "solana",
    name: "Solana",
    type: "solana",
    color: "#9945FF",
    rpcUrl: "https://api.mainnet-beta.solana.com",
    usdc: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    decimals: 6,
    explorerUrl: "https://solscan.io",
    nativeSymbol: "SOL",
    nativeDecimals: 9,
    icon: "◎",
  },
};

export const SUPPORTED_CHAINS = Object.values(CHAINS);
export const CRYPTO_CHAINS = SUPPORTED_CHAINS.filter((c) => c.type !== "fiat");
export const EVM_CHAINS = SUPPORTED_CHAINS.filter((c) => c.type === "evm");
