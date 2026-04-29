"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { TokenInput } from "@/components/token-input"
import { ArrowLeft, Plus, Info } from "lucide-react"

interface CreatePoolProps {
  isConnected: boolean
  setIsConnected: (value: boolean) => void
  onBack: () => void
}

export function CreatePool({ isConnected, setIsConnected, onBack }: CreatePoolProps) {
  const [tokenAAmount, setTokenAAmount] = useState("")
  const [tokenBAmount, setTokenBAmount] = useState("")
  const [tokenA, setTokenA] = useState("ETH")
  const [tokenB, setTokenB] = useState("USDC")
  const [feeRate, setFeeRate] = useState("0.3")

  const handleCreatePool = () => {
    if (!isConnected) {
      setIsConnected(true)
      return
    }
    console.log("Creating pool:", tokenA, tokenB, feeRate, tokenAAmount, tokenBAmount)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h2 className="text-2xl font-bold text-foreground">Create New Pool</h2>
      </div>

      <Card className="p-4 space-y-4 bg-card border-border max-w-md mx-auto">
        <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
          <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            You are the first liquidity provider. The ratio of tokens you add will set the price of this pool.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="fee-rate" className="text-sm font-medium text-foreground">
            Fee Rate
          </Label>
          <div className="flex gap-2">
            {["0.05", "0.3", "1"].map((rate) => (
              <Button
                key={rate}
                variant={feeRate === rate ? "default" : "outline"}
                size="sm"
                className="flex-1"
                onClick={() => setFeeRate(rate)}
              >
                {rate}%
              </Button>
            ))}
          </div>
        </div>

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
          <div className="px-3 py-2 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Initial Price</span>
              <span className="font-medium text-foreground">
                1 {tokenA} = {(Number(tokenBAmount) / Number(tokenAAmount)).toFixed(4)} {tokenB}
              </span>
            </div>
          </div>
        )}

        <Button
          className="w-full h-12 text-base font-semibold"
          onClick={handleCreatePool}
          disabled={!tokenAAmount || !tokenBAmount || Number(tokenAAmount) <= 0 || Number(tokenBAmount) <= 0}
        >
          {!isConnected ? "Connect Wallet" : "Create Pool"}
        </Button>
      </Card>
    </div>
  )
}
