// Token definitions for Arc testnet
export interface Token {
  symbol: string
  name: string
  address: string
  decimals: number
  logoUrl?: string
  isNative?: boolean
}

export const ARC_TOKENS: Token[] = [
  {
    symbol: "USDC",
    name: "USD Coin",
    address: "0x3600000000000000000000000000000000000000",
    decimals: 18, // Native USDC on Arc uses 18 decimals
    isNative: true,
  },
  {
    symbol: "EURC",
    name: "Euro Coin",
    address: "0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a",
    decimals: 6,
  },
  {
    symbol: "USYC",
    name: "USD Yield Coin",
    address: "0xe9185F0c5F296Ed1797AaE4238D26CCaBEadb86C",
    decimals: 6,
  },
]

export const ARC_CONTRACTS = {
  // CCTP Contracts
  tokenMessenger: "0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA",
  messageTransmitter: "0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275",
  tokenMinter: "0xb43db544E2c27092c107639Ad201b3dEfAbcF192",

  // Gateway Contracts
  gatewayWallet: "0x0077777d7EBA4688BDeF3E311b846F25870A19B9",
  gatewayMinter: "0x0022222ABE238Cc2C7Bb1f21003F0a260052475B",

  // Payments
  fxEscrow: "0x1f91886C7028986aD885ffCee0e40b75C9cd5aC1",
  permit2: "0x000000000022D473030F116dDEE9F6B43aC78BA3",
} as const

export function getTokenBySymbol(symbol: string): Token | undefined {
  return ARC_TOKENS.find((token) => token.symbol === symbol)
}

export function getTokenByAddress(address: string): Token | undefined {
  return ARC_TOKENS.find((token) => token.address.toLowerCase() === address.toLowerCase())
}
