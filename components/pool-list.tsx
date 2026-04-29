"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Droplets, TrendingUp, Percent } from "lucide-react"

interface PoolListProps {
  isConnected: boolean
  setIsConnected: (value: boolean) => void
  onAddLiquidity: () => void
  onRemoveLiquidity: () => void
}

const mockPools = [
  {
    id: 1,
    tokenA: "ETH",
    tokenB: "USDC",
    liquidity: "125,430",
    volume24h: "48,230",
    apr: "12.5",
    yourLiquidity: "2,450",
    yourShare: "1.95",
  },
  {
    id: 2,
    tokenA: "ETH",
    tokenB: "DAI",
    liquidity: "89,320",
    volume24h: "32,150",
    apr: "8.3",
    yourLiquidity: "0",
    yourShare: "0",
  },
  {
    id: 3,
    tokenA: "USDC",
    tokenB: "DAI",
    liquidity: "245,670",
    volume24h: "95,480",
    apr: "5.2",
    yourLiquidity: "1,820",
    yourShare: "0.74",
  },
  {
    id: 4,
    tokenA: "WBTC",
    tokenB: "ETH",
    liquidity: "156,890",
    volume24h: "62,340",
    apr: "14.2",
    yourLiquidity: "0",
    yourShare: "0",
  },
  {
    id: 5,
    tokenA: "ARC",
    tokenB: "USDC",
    liquidity: "78,450",
    volume24h: "28,960",
    apr: "18.7",
    yourLiquidity: "0",
    yourShare: "0",
  },
  {
    id: 6,
    tokenA: "LINK",
    tokenB: "ETH",
    liquidity: "92,340",
    volume24h: "35,120",
    apr: "10.3",
    yourLiquidity: "0",
    yourShare: "0",
  },
  {
    id: 7,
    tokenA: "UNI",
    tokenB: "USDT",
    liquidity: "67,820",
    volume24h: "22,450",
    apr: "9.1",
    yourLiquidity: "0",
    yourShare: "0",
  },
]

export function PoolList({ isConnected, setIsConnected, onAddLiquidity, onRemoveLiquidity }: PoolListProps) {
  if (!isConnected) {
    return (
      <Card className="p-8 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
          <Droplets className="w-8 h-8 text-primary" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-foreground">Connect Wallet</h3>
          <p className="text-muted-foreground leading-relaxed">
            Connect your wallet to view and manage your liquidity positions
          </p>
        </div>
        <Button onClick={() => setIsConnected(true)} className="w-full max-w-xs mx-auto" size="lg">
          Connect Wallet
        </Button>
      </Card>
    )
  }

  const userPools = mockPools.filter((pool) => Number(pool.yourLiquidity) > 0)

  return (
    <div className="space-y-4">
      {/* User Positions */}
      {userPools.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground">Your Positions</h3>
          {userPools.map((pool) => (
            <Card key={pool.id} className="p-4 space-y-4 bg-card border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">{pool.tokenA}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-accent/20 border-2 border-card flex items-center justify-center">
                      <span className="text-sm font-bold text-accent">{pool.tokenB}</span>
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {pool.tokenA}/{pool.tokenB}
                    </div>
                    <div className="text-sm text-muted-foreground">{pool.yourShare}% of pool</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-foreground">${pool.yourLiquidity}</div>
                  <div className="text-sm text-primary">+{pool.apr}% APR</div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={onAddLiquidity}>
                  Add
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" onClick={onRemoveLiquidity}>
                  Remove
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* All Pools */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">All Pools</h3>
        {mockPools.map((pool) => (
          <Card key={pool.id} className="p-4 space-y-3 bg-card border-border hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">{pool.tokenA}</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-accent/20 border-2 border-card flex items-center justify-center">
                    <span className="text-sm font-bold text-accent">{pool.tokenB}</span>
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {pool.tokenA}/{pool.tokenB}
                  </div>
                </div>
              </div>
              <Button onClick={onAddLiquidity} size="sm">
                Add Liquidity
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-border">
              <div>
                <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <Droplets className="w-3 h-3" />
                  TVL
                </div>
                <div className="font-semibold text-foreground">${pool.liquidity}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  Volume 24h
                </div>
                <div className="font-semibold text-foreground">${pool.volume24h}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <Percent className="w-3 h-3" />
                  APR
                </div>
                <div className="font-semibold text-primary">{pool.apr}%</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
