'use client'

import { useEffect, useState } from 'react'
import { Monitor, Loader2 } from 'lucide-react'

export default function PairPage() {
  const [pairingCode, setPairingCode] = useState<string>('')
  const [isLoading, setIsLoading] = useState(true)
  
  useEffect(() => {
    // Generate pairing code
    const generateCode = async () => {
      try {
        const response = await fetch('/api/pairing/generate', {
          method: 'POST'
        })
        const data = await response.json()
        setPairingCode(data.code)
        setIsLoading(false)
      } catch (error) {
        console.error('Error generating pairing code:', error)
        setIsLoading(false)
      }
    }
    
    generateCode()
    
    // Poll for pairing status
    const interval = setInterval(async () => {
      if (pairingCode) {
        try {
          const response = await fetch(`/api/pairing/status?code=${pairingCode}`)
          const data = await response.json()
          
          if (data.paired) {
            clearInterval(interval)
            window.location.href = `/screen/${data.displayId}`
          }
        } catch (error) {
          console.error('Error checking pairing status:', error)
        }
      }
    }, 3000)
    
    return () => clearInterval(interval)
  }, [pairingCode])
  
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-secondary rounded-2xl p-12 border border-border text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/20 rounded-full mb-4">
              <Monitor className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Pair Display
            </h1>
            <p className="text-muted-foreground text-lg">
              Enter this code in the control panel to pair this display
            </p>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Generating pairing code...</span>
            </div>
          ) : (
            <>
              <div className="bg-background rounded-xl p-8 mb-6 border-2 border-primary">
                <div className="text-7xl font-bold text-primary tracking-wider font-mono">
                  {pairingCode}
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Waiting for pairing...</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}