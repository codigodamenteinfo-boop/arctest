"use client"

import { SwapInterface } from "@/components/swap-interface"
import { LiquidityInterface } from "@/components/liquidity-interface"
import { WalletConnect } from "@/components/wallet-connect"
import { WalletBalancePanel } from "@/components/wallet-balance-panel"
import { Button } from "@/components/ui/button"
import { Settings, Droplets, ArrowLeftRight } from "lucide-react"
import { useState } from "react"
import { useAccount, useBalance } from "wagmi"
import { ARC_TESTNET } from "@/lib/arc-config"

export default function Home() {
  const [activeTab, setActiveTab] = useState<"swap" | "liquidity">("swap")
  const { isConnected, address } = useAccount()
  
  const { data: nativeBalance } = useBalance({
    address,
    chainId: ARC_TESTNET.id,
  })

  const formattedBalance = nativeBalance ? Number(nativeBalance.formatted).toFixed(4) : "0.0000"

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-semibold text-lg text-foreground">Arc Swap</span>
            </div>
            <div className="flex items-center gap-3">
              {isConnected && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-border">
                  <span className="text-sm font-medium text-foreground">{formattedBalance} USDC</span>
                </div>
              )}
              <WalletConnect />
              <Button variant="ghost" size="icon" className="rounded-full">
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 mt-4">
            <Button
              variant={activeTab === "swap" ? "default" : "ghost"}
              className="flex-1 gap-2"
              onClick={() => setActiveTab("swap")}
            >
              <ArrowLeftRight className="w-4 h-4" />
              Swap
            </Button>
            <Button
              variant={activeTab === "liquidity" ? "default" : "ghost"}
              className="flex-1 gap-2"
              onClick={() => setActiveTab("liquidity")}
            >
              <Droplets className="w-4 h-4" />
              Liquidity
            </Button>
          </div>
        </div>
      </header>

      {/* Network Badge */}
      <div className="flex justify-center pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-medium text-primary">Arc Testnet</span>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto w-full px-4 py-6 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Balance Panel - Left Side */}
          <div className="md:col-span-1">
            <WalletBalancePanel />
          </div>

          {/* Main Content - Right Side */}
          <div className="md:col-span-2">
            {activeTab === "swap" ? (
              <SwapInterface isConnected={isConnected} setIsConnected={() => {}} />
            ) : (
              <LiquidityInterface isConnected={isConnected} setIsConnected={() => {}} />
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-auto">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <a
                href="https://x.com/arc"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span className="text-sm font-medium">Arc</span>
              </a>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Created by</span>
              <a
                href="https://x.com/adelmar_e"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span className="font-medium">adelmar_e</span>
              </a>
              <span className="text-border">|</span>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
                <span className="font-medium">adelmarff_</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
