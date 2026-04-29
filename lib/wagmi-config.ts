"use client"

import { createConfig, http } from "wagmi"
import { injected } from "wagmi/connectors"
import { ARC_TESTNET } from "./arc-config"

export const wagmiConfig = createConfig({
  chains: [ARC_TESTNET],
  connectors: [injected()],
  transports: {
    [ARC_TESTNET.id]: http(ARC_TESTNET.rpcUrls.default.http[0]),
  },
})
