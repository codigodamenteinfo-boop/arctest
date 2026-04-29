"use client"

import { useAccount, useBalance, useReadContract } from "wagmi"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ARC_TOKENS } from "@/lib/tokens"
import { ARC_TESTNET } from "@/lib/arc-config"
import { formatUnits } from "viem"

const ERC20_ABI = [
  {
    constant: true,
    inputs: [{ name: "_owner", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "balance", type: "uint256" }],
    type: "function",
  },
] as const

export function WalletBalancePanel() {
  const { address, isConnected } = useAccount()

  // Get native USDC balance (gas token)
  const { data: nativeBalance } = useBalance({
    address,
    chainId: ARC_TESTNET.id,
  })

  // Get ERC-20 token balances
  const { data: eurcBalance } = useReadContract({
    address: ARC_TOKENS[1].address as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    chainId: ARC_TESTNET.id,
  })

  const { data: usycBalance } = useReadContract({
    address: ARC_TOKENS[2].address as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    chainId: ARC_TESTNET.id,
  })

  if (!isConnected || !address) {
    return (
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">Wallet Balance</CardTitle>
          <CardDescription>Connect your wallet to view balances</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  // Native USDC uses 18 decimals on Arc
  const formattedNativeBalance = nativeBalance 
    ? Number(nativeBalance.formatted).toFixed(4) 
    : "0.0000"

  // ERC-20 tokens use 6 decimals
  const formattedEurcBalance = eurcBalance 
    ? Number(formatUnits(eurcBalance as bigint, 6)).toFixed(4) 
    : "0.0000"

  const formattedUsycBalance = usycBalance 
    ? Number(formatUnits(usycBalance as bigint, 6)).toFixed(4) 
    : "0.0000"

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-lg">Your Arc Testnet Balance</CardTitle>
        <CardDescription className="text-xs">
          {address.slice(0, 6)}...{address.slice(-4)}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-semibold text-primary">$</span>
            </div>
            <div>
              <p className="text-sm font-medium">{ARC_TOKENS[0].name}</p>
              <p className="text-xs text-muted-foreground">{ARC_TOKENS[0].symbol}</p>
            </div>
          </div>
          <p className="text-sm font-semibold">{formattedNativeBalance}</p>
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-semibold text-primary">€</span>
            </div>
            <div>
              <p className="text-sm font-medium">{ARC_TOKENS[1].name}</p>
              <p className="text-xs text-muted-foreground">{ARC_TOKENS[1].symbol}</p>
            </div>
          </div>
          <p className="text-sm font-semibold">{formattedEurcBalance}</p>
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-semibold text-primary">Y</span>
            </div>
            <div>
              <p className="text-sm font-medium">{ARC_TOKENS[2].name}</p>
              <p className="text-xs text-muted-foreground">{ARC_TOKENS[2].symbol}</p>
            </div>
          </div>
          <p className="text-sm font-semibold">{formattedUsycBalance}</p>
        </div>
      </CardContent>
    </Card>
  )
}
