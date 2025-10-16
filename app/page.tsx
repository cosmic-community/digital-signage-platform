import { getDisplays, getPlaylists, getContentItems } from '@/lib/cosmic'
import { Display, Playlist, ContentItem } from '@/types'
import Link from 'next/link'
import { Monitor, List, Film, TrendingUp, Clock, Wifi } from 'lucide-react'
import DashboardStats from '@/components/DashboardStats'
import DisplayList from '@/components/DisplayList'
import Navigation from '@/components/Navigation'

export default async function Home() {
  const displays = await getDisplays() as Display[]
  const playlists = await getPlaylists() as Playlist[]
  const contentItems = await getContentItems() as ContentItem[]
  
  const activeDisplays = displays.filter(d => d.metadata?.status?.key === 'active')
  const totalContent = contentItems.length
  const activePlaylists = playlists.filter(p => p.metadata?.active === true)
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Digital Signage Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage displays, content, and playlists in real-time
          </p>
        </div>
        
        <DashboardStats 
          displays={displays}
          playlists={playlists}
          contentItems={contentItems}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <div className="bg-secondary rounded-lg p-6 border border-border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-foreground">
                  Active Displays
                </h2>
                <Link 
                  href="/displays"
                  className="text-primary hover:text-primary/80 text-sm font-medium"
                >
                  View All →
                </Link>
              </div>
              
              <DisplayList displays={displays} />
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-secondary rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link 
                  href="/pair"
                  className="block w-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 rounded-lg font-medium text-center transition-colors"
                >
                  <Monitor className="inline-block w-5 h-5 mr-2" />
                  Pair New Display
                </Link>
                <Link 
                  href="/content"
                  className="block w-full bg-accent hover:bg-accent/90 text-accent-foreground px-4 py-3 rounded-lg font-medium text-center transition-colors"
                >
                  <Film className="inline-block w-5 h-5 mr-2" />
                  Add Content
                </Link>
                <Link 
                  href="/playlists"
                  className="block w-full bg-muted hover:bg-muted/80 text-muted-foreground px-4 py-3 rounded-lg font-medium text-center transition-colors"
                >
                  <List className="inline-block w-5 h-5 mr-2" />
                  Create Playlist
                </Link>
              </div>
            </div>
            
            <div className="bg-secondary rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                System Status
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Wifi className="w-4 h-4" />
                    <span className="text-sm">Sync Status</span>
                  </div>
                  <span className="text-success text-sm font-medium">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Last Update</span>
                  </div>
                  <span className="text-foreground text-sm font-medium">Just now</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">Uptime</span>
                  </div>
                  <span className="text-foreground text-sm font-medium">99.9%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}