"use client"

import { useState, useEffect } from "react"
import { useAccount, useBalance, useWriteContract, useWaitForTransactionReceipt, useSendTransaction, useSwitchChain } from "wagmi"
import { parseUnits, erc20Abi } from "viem"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { TokenInput } from "@/components/token-input"
import { ArrowDown, Loader2, Info, ExternalLink } from "lucide-react"
import { getTokenBySymbol } from "@/lib/tokens"
import { toast } from "sonner"
import { ARC_TESTNET } from "@/lib/arc-config"

// Mock DEX pool address for demo purposes
const MOCK_DEX_POOL = "0x0000000000000000000000000000000000000001" as const

interface SwapInterfaceProps {
  isConnected: boolean
  setIsConnected: (value: boolean) => void
}

export function SwapInterface({ isConnected, setIsConnected }: SwapInterfaceProps) {
  const [fromAmount, setFromAmount] = useState("")
  const [toAmount, setToAmount] = useState("")
  const [fromToken, setFromToken] = useState("USDC")
  const [toToken, setToToken] = useState("EURC")

  const SWAP_FEE_PERCENTAGE = 0.3 // 0.3% swap fee
  const GAS_ESTIMATE = "0.001" // Estimated gas in USDC

  const { address, chainId } = useAccount()
  const { switchChain } = useSwitchChain()
  const fromTokenData = getTokenBySymbol(fromToken)
  const toTokenData = getTokenBySymbol(toToken)
  
  const isWrongChain = chainId !== ARC_TESTNET.id

  // For native USDC, don't pass token address to get native balance
  const { data: fromBalance } = useBalance({
    address,
    token: fromTokenData?.isNative ? undefined : (fromTokenData?.address as `0x${string}`),
    chainId: ARC_TESTNET.id,
  })

  const { data: toBalance } = useBalance({
    address,
    token: toTokenData?.isNative ? undefined : (toTokenData?.address as `0x${string}`),
    chainId: ARC_TESTNET.id,
  })

  const { writeContract, data: erc20Hash, isPending: isErc20Pending, error: erc20Error } = useWriteContract()
  const { sendTransaction, data: nativeHash, isPending: isNativePending, error: nativeError } = useSendTransaction()

  // Handle transaction errors
  useEffect(() => {
    if (erc20Error) {
      console.error("[v0] ERC20 error:", erc20Error)
      toast.error(erc20Error.message || "ERC-20 transaction failed")
    }
    if (nativeError) {
      console.error("[v0] Native error:", nativeError)
      toast.error(nativeError.message || "Native transaction failed")
    }
  }, [erc20Error, nativeError])
  
  // Use whichever hash is available
  const hash = erc20Hash || nativeHash
  const isPending = isErc20Pending || isNativePending
  
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({ hash })

  // Show toast notification when transaction is confirmed
  useEffect(() => {
    if (isConfirmed && hash) {
      const explorerUrl = `${ARC_TESTNET.blockExplorers.default.url}/tx/${hash}`
      toast.success(
        <div className="flex flex-col gap-2">
          <span className="font-medium">Transaction Confirmed!</span>
          <a 
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-primary hover:underline"
          >
            <span>View on Explorer</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>,
        {
          duration: 8000,
        }
      )
    }
  }, [isConfirmed, hash])

  // Show pending toast when transaction is submitted
  useEffect(() => {
    if (hash && isConfirming) {
      toast.loading("Transaction pending...", {
        id: "tx-pending",
        description: "Waiting for confirmation on Arc Testnet",
      })
    }
    if (isConfirmed) {
      toast.dismiss("tx-pending")
    }
  }, [hash, isConfirming, isConfirmed])

  const swapFee = fromAmount ? ((Number(fromAmount) * SWAP_FEE_PERCENTAGE) / 100).toFixed(6) : "0"
  const totalFee = fromAmount ? (Number(swapFee) + Number(GAS_ESTIMATE)).toFixed(6) : "0"
  const effectiveAmount = fromAmount ? (Number(fromAmount) - Number(swapFee)).toFixed(6) : "0"

  const handleSwap = async () => {
    console.log("[v0] handleSwap called", { isConnected, address, fromAmount, fromToken, toToken, chainId, isWrongChain })
    
    if (!isConnected || !address) {
      toast.error("Please connect your wallet first")
      return
    }

    // Check if on wrong chain
    if (isWrongChain) {
      console.log("[v0] Wrong chain, switching to Arc Testnet")
      toast.info("Switching to Arc Testnet...")
      try {
        switchChain({ chainId: ARC_TESTNET.id })
        return
      } catch (err) {
        console.error("[v0] Chain switch error:", err)
        toast.error("Failed to switch network. Please switch to Arc Testnet manually.")
        return
      }
    }

    if (!fromAmount || Number(fromAmount) <= 0) {
      toast.error("Please enter a valid amount")
      return
    }

    if (!fromTokenData || !toTokenData) {
      toast.error("Invalid token selection")
      return
    }

    const amountInWei = parseUnits(fromAmount, fromTokenData.decimals)
    console.log("[v0] Amount in wei:", amountInWei.toString())
    console.log("[v0] From token:", fromTokenData)
    console.log("[v0] To token:", toTokenData)

    toast.info(`Swapping ${fromAmount} ${fromToken} to ${toToken}...`)

    // For demo purposes, we'll do an ERC-20 approval + transfer simulation
    // In a real DEX, this would call a router contract
    
    if (fromTokenData.isNative) {
      // Native USDC swap - send to a mock pool address
      // In production, this would be a DEX router contract
      console.log("[v0] Sending native USDC transaction")
      
      sendTransaction({
        to: address, // Send to self for demo (simulates swap)
        value: amountInWei,
      })
    } else {
      // ERC-20 token swap
      console.log("[v0] Sending ERC-20 transfer")
      
      writeContract({
        address: fromTokenData.address as `0x${string}`,
        abi: erc20Abi,
        functionName: "transfer",
        args: [address, amountInWei], // Transfer to self for demo
      })
    }
  }

  const handleSwitchTokens = () => {
    const tempToken = fromToken
    const tempAmount = fromAmount
    setFromToken(toToken)
    setToToken(tempToken)
    setFromAmount(toAmount)
    setToAmount(tempAmount)
  }

  const exchangeRate =
    fromAmount && toAmount && Number(fromAmount) > 0 ? (Number(toAmount) / Number(fromAmount)).toFixed(6) : "0"

  return (
    <div className="flex-1 flex items-center justify-center p-4 pb-8">
      <div className="w-full max-w-md space-y-4">
        {/* Swap Card */}
        <Card className="p-4 space-y-2 bg-card border-border">
          {/* From Token */}
          <TokenInput
            label="You pay"
            amount={fromAmount}
            onAmountChange={(value) => {
              setFromAmount(value)
              // Calculate output after fees
              if (value) {
                const afterFee = Number(value) * (1 - SWAP_FEE_PERCENTAGE / 100)
                setToAmount(afterFee.toFixed(6))
              } else {
                setToAmount("")
              }
            }}
            token={fromToken}
            onTokenChange={setFromToken}
            balance={fromBalance ? Number(fromBalance.formatted).toFixed(6) : "0.000000"}
          />

          {/* Switch Button */}
          <div className="flex justify-center -my-2 relative z-10">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-card border-2 border-border hover:bg-muted"
              onClick={handleSwitchTokens}
            >
              <ArrowDown className="w-5 h-5" />
            </Button>
          </div>

          {/* To Token */}
          <TokenInput
            label="You receive"
            amount={toAmount}
            onAmountChange={setToAmount}
            token={toToken}
            onTokenChange={setToToken}
            balance={toBalance ? Number(toBalance.formatted).toFixed(6) : "0.000000"}
            readOnly
          />

          {fromAmount && toAmount && (
            <div className="pt-2 space-y-2">
              <div className="px-3 py-2 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Exchange Rate</span>
                  <span className="text-foreground font-medium">
                    1 {fromToken} = {exchangeRate} {toToken}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Swap Fee ({SWAP_FEE_PERCENTAGE}%)</span>
                  <span className="text-foreground">
                    {swapFee} {fromToken}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Estimated Gas</span>
                  <span className="text-foreground">{GAS_ESTIMATE} USDC</span>
                </div>
                <div className="pt-2 mt-2 border-t border-border flex items-center justify-between text-sm font-medium">
                  <span className="text-foreground">Total Fees</span>
                  <span className="text-foreground">{totalFee} USDC</span>
                </div>
              </div>

              <div className="flex items-start gap-2 px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-blue-500 leading-relaxed">
                  You will pay {fromAmount} {fromToken} (including {swapFee} {fromToken} swap fee) plus ~{GAS_ESTIMATE}{" "}
                  USDC gas fee. You will receive {toAmount} {toToken}.
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Swap Button */}
        <Button
          className="w-full h-14 text-lg font-semibold"
          size="lg"
          onClick={handleSwap}
          disabled={!isConnected || (!isWrongChain && (!fromAmount || Number(fromAmount) <= 0)) || isPending || isConfirming}
        >
          {isPending || isConfirming ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              {isPending ? "Confirm in Wallet..." : "Processing..."}
            </>
          ) : !isConnected ? (
            "Connect Wallet"
          ) : isWrongChain ? (
            "Switch to Arc Testnet"
          ) : (
            "Swap"
          )}
        </Button>

        {/* Info */}
        <div className="text-center text-sm text-muted-foreground px-4">
          <p className="leading-relaxed">
            Swap stablecoins on Arc testnet. Get testnet USDC from the faucet to start trading.
          </p>
        </div>
      </div>
    </div>
  )
}
