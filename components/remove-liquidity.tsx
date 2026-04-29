"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { ArrowLeft, ArrowDown } from "lucide-react"

interface RemoveLiquidityProps {
  isConnected: boolean
  onBack: () => void
}

export function RemoveLiquidity({ isConnected, onBack }: RemoveLiquidityProps) {
  const [percentage, setPercentage] = useState([50])

  const tokenA = "ETH"
  const tokenB = "USDC"
  const totalLiquidity = 2450
  const tokenAAmount = (1.2 * percentage[0]) / 100
  const tokenBAmount = (2430 * percentage[0]) / 100

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h2 className="text-2xl font-bold text-foreground">Remove Liquidity</h2>
      </div>

      <Card className="p-4 space-y-6 bg-card border-border max-w-md mx-auto">
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-2">Amount to Remove</div>
            <div className="text-4xl font-bold text-foreground">{percentage[0]}%</div>
          </div>

          <div className="space-y-3">
            <Slider value={percentage} onValueChange={setPercentage} max={100} step={1} className="w-full" />
            <div className="flex gap-2">
              {[25, 50, 75, 100].map((value) => (
                <Button
                  key={value}
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  onClick={() => setPercentage([value])}
                >
                  {value}%
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <ArrowDown className="w-5 h-5 text-muted-foreground" />
        </div>

        <div className="space-y-2">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">{tokenA}</span>
                </div>
                <span className="font-medium text-foreground">{tokenA}</span>
              </div>
              <span className="text-lg font-semibold text-foreground">{tokenAAmount.toFixed(4)}</span>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-accent">{tokenB}</span>
                </div>
                <span className="font-medium text-foreground">{tokenB}</span>
              </div>
              <span className="text-lg font-semibold text-foreground">{tokenBAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="px-3 py-2 rounded-lg bg-muted/50 border border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Price Impact</span>
            <span className="font-medium text-foreground">&lt;0.01%</span>
          </div>
        </div>

        <Button className="w-full h-12 text-base font-semibold">Remove Liquidity</Button>
      </Card>
    </div>
  )
}
