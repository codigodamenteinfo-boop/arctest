"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AddLiquidity } from "@/components/add-liquidity"
import { RemoveLiquidity } from "@/components/remove-liquidity"
import { PoolList } from "@/components/pool-list"
import { CreatePool } from "@/components/create-pool"
import { Plus } from "lucide-react"

interface LiquidityInterfaceProps {
  isConnected: boolean
  setIsConnected: (value: boolean) => void
}

export function LiquidityInterface({ isConnected, setIsConnected }: LiquidityInterfaceProps) {
  const [view, setView] = useState<"pools" | "add" | "remove" | "create">("pools")

  return (
    <div className="flex-1 p-4 pb-8">
      <div className="max-w-4xl mx-auto space-y-4">
        {view === "pools" ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Your Liquidity</h2>
              <div className="flex gap-2">
                <Button onClick={() => setView("create")} variant="outline" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Create Pool
                </Button>
                <Button onClick={() => setView("add")} className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Liquidity
                </Button>
              </div>
            </div>
            <PoolList
              isConnected={isConnected}
              setIsConnected={setIsConnected}
              onAddLiquidity={() => setView("add")}
              onRemoveLiquidity={() => setView("remove")}
            />
          </>
        ) : view === "add" ? (
          <AddLiquidity isConnected={isConnected} setIsConnected={setIsConnected} onBack={() => setView("pools")} />
        ) : view === "remove" ? (
          <RemoveLiquidity isConnected={isConnected} onBack={() => setView("pools")} />
        ) : (
          <CreatePool isConnected={isConnected} setIsConnected={setIsConnected} onBack={() => setView("pools")} />
        )}
      </div>
    </div>
  )
}
