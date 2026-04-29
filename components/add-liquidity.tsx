"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { TokenInput } from "@/components/token-input"
import { ArrowLeft, Plus, Info } from "lucide-react"

interface AddLiquidityProps {
  isConnected: boolean
  setIsConnected: (value: boolean) => void
  onBack: () => void
}

export function AddLiquidity({ isConnected, setIsConnected, onBack }: AddLiquidityProps) {
  const [tokenAAmount, setTokenAAmount] = useState("")
  const [tokenBAmount, setTokenBAmount] = useState("")
  const [tokenA, setTokenA] = useState("ETH")
  const [tokenB, setTokenB] = useState("USDC")

  const handleAddLiquidity = () => {
    if (!isConnected) {
      setIsConnected(true)
      return
    }
    console.log("Adding liquidity:", tokenAAmount, tokenA, tokenBAmount, tokenB)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h2 className="text-2xl font-bold text-foreground">Add Liquidity</h2>
      </div>

      <Card className="p-4 space-y-4 bg-card border-border max-w-md mx-auto">
        <TokenInput
          label="Token A"
          amount={tokenAAmount}
          onAmountChange={setTokenAAmount}
          token={tokenA}
          onTokenChange={setTokenA}
          balance="0.0000"
        />

        <div className="flex justify-center">
          <div className="w-10 h-10 rounded-full bg-muted border-2 border-border flex items-center justify-center">
            <Plus className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>

        <TokenInput
          label="Token B"
          amount={tokenBAmount}
          onAmountChange={setTokenBAmount}
          token={tokenB}
          onTokenChange={setTokenB}
          balance="0.0000"
        />

        {tokenAAmount && tokenBAmount && (
          <div className="space-y-2 pt-2">
            <div className="px-3 py-2 rounded-lg bg-muted/50 border border-border">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Prices and Pool Share</span>
              </div>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {tokenA} per {tokenB}
                  </span>
                  <span className="font-medium text-foreground">
                    {(Number(tokenAAmount) / Number(tokenBAmount)).toFixed(6)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {tokenB} per {tokenA}
                  </span>
                  <span className="font-medium text-foreground">
                    {(Number(tokenBAmount) / Number(tokenAAmount)).toFixed(6)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Share of Pool</span>
                  <span className="font-medium text-primary">0.05%</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
              <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                By adding liquidity you'll earn 0.3% of all trades on this pair proportional to your share of the pool.
                Fees are added to the pool and accrue in real time.
              </p>
            </div>
          </div>
        )}

        <Button
          className="w-full h-12 text-base font-semibold"
          onClick={handleAddLiquidity}
          disabled={!tokenAAmount || !tokenBAmount || Number(tokenAAmount) <= 0 || Number(tokenBAmount) <= 0}
        >
          {!isConnected ? "Connect Wallet" : "Add Liquidity"}
        </Button>
      </Card>
    </div>
  )
}
