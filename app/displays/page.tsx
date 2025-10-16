import { getDisplays } from '@/lib/cosmic'
import { Display } from '@/types'
import Navigation from '@/components/Navigation'
import DisplayCard from '@/components/DisplayCard'
import Link from 'next/link'
import { Plus } from 'lucide-react'

export default async function DisplaysPage() {
  const displays = await getDisplays() as Display[]
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Display Management
            </h1>
            <p className="text-muted-foreground">
              Monitor and control all connected displays
            </p>
          </div>
          <Link 
            href="/pair"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Pair Display
          </Link>
        </div>
        
        {displays.length === 0 ? (
          <div className="bg-secondary rounded-lg p-12 border border-border text-center">
            <p className="text-muted-foreground text-lg mb-4">No displays found</p>
            <Link 
              href="/pair"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
            >
              <Plus className="w-5 h-5" />
              Pair your first display
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displays.map((display) => (
              <DisplayCard key={display.id} display={display} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}