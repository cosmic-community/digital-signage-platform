'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Monitor, ArrowRight } from 'lucide-react'

export default function ScreenPage() {
  const [pairingCode, setPairingCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    
    try {
      const response = await fetch('/api/pairing/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: pairingCode })
      })
      
      const data = await response.json()
      
      if (data.success && data.displayId) {
        router.push(`/screen/${data.displayId}`)
      } else {
        setError('Invalid pairing code. Please try again.')
      }
    } catch (error) {
      setError('Failed to verify pairing code. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-secondary rounded-2xl p-8 border border-border">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
              <Monitor className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Enter Pairing Code
            </h1>
            <p className="text-muted-foreground">
              Enter the 6-digit code from your display
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                maxLength={6}
                value={pairingCode}
                onChange={(e) => setPairingCode(e.target.value.toUpperCase())}
                placeholder="000000"
                className="w-full text-center text-4xl font-bold tracking-widest bg-background border-2 border-border focus:border-primary rounded-xl px-6 py-4 text-foreground placeholder:text-muted-foreground/30 outline-none transition-colors"
                required
              />
            </div>
            
            {error && (
              <div className="bg-error/10 border border-error/20 rounded-lg p-3 text-error text-sm text-center">
                {error}
              </div>
            )}
            
            <button
              type="submit"
              disabled={isLoading || pairingCode.length !== 6}
              className="w-full bg-primary hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground text-primary-foreground px-6 py-4 rounded-xl font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  Pair Display
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}