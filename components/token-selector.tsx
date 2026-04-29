"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { X, Search } from "lucide-react"
import { useState } from "react"
import { ARC_TOKENS } from "@/lib/tokens"

interface TokenSelectorProps {
  onSelect: (token: string) => void
  onClose: () => void
  selectedToken?: string
}

export function TokenSelector({ onSelect, onClose, selectedToken }: TokenSelectorProps) {
  const [search, setSearch] = useState("")

  const filteredTokens = ARC_TOKENS.filter(
    (token) =>
      token.symbol.toLowerCase().includes(search.toLowerCase()) ||
      token.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card border-border animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Select a token</h3>
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search name or symbol"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-secondary/50 border-border"
            />
          </div>

          {/* Token List */}
          <div className="max-h-96 overflow-y-auto space-y-1 pr-2 scrollbar-thin">
            {filteredTokens.map((token) => (
              <button
                key={token.symbol}
                onClick={() => {
                  onSelect(token.symbol)
                  onClose()
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors ${
                  selectedToken === token.symbol ? "bg-muted" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-primary">{token.symbol.charAt(0)}</span>
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-foreground">{token.symbol}</div>
                  <div className="text-sm text-muted-foreground">{token.name}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
