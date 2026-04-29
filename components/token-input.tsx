"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { useState } from "react"
import { TokenSelector } from "@/components/token-selector"

interface TokenInputProps {
  label: string
  amount: string
  onAmountChange: (value: string) => void
  token: string
  onTokenChange: (value: string) => void
  balance: string
  readOnly?: boolean
}

export function TokenInput({
  label,
  amount,
  onAmountChange,
  token,
  onTokenChange,
  balance,
  readOnly = false,
}: TokenInputProps) {
  const [showTokenSelector, setShowTokenSelector] = useState(false)

  const handleMaxClick = () => {
    onAmountChange(balance)
  }

  return (
    <>
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-sm text-muted-foreground">{label}</span>
          <span className="text-xs text-muted-foreground">Balance: {balance}</span>
        </div>
        <div className="flex items-center gap-2 p-4 rounded-xl bg-secondary/50 border border-border">
          <input
            type="text"
            placeholder="0.0"
            value={amount}
            onChange={(e) => {
              const value = e.target.value
              if (value === "" || /^\d*\.?\d*$/.test(value)) {
                onAmountChange(value)
              }
            }}
            readOnly={readOnly}
            className="flex-1 bg-transparent text-2xl font-semibold outline-none text-foreground placeholder:text-muted-foreground"
          />
          <div className="flex items-center gap-2">
            {!readOnly && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-xs font-medium text-primary hover:text-primary hover:bg-primary/10"
                onClick={handleMaxClick}
              >
                MAX
              </Button>
            )}
            <Button
              variant="ghost"
              className="h-10 px-3 gap-2 hover:bg-muted rounded-lg"
              onClick={() => setShowTokenSelector(true)}
            >
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <span className="text-xs font-bold text-primary-foreground">{token.charAt(0)}</span>
              </div>
              <span className="font-semibold text-foreground">{token}</span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>
        </div>
      </div>

      {showTokenSelector && (
        <TokenSelector onSelect={onTokenChange} onClose={() => setShowTokenSelector(false)} selectedToken={token} />
      )}
    </>
  )
}
