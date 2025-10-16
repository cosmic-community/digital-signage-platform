import { getPlaylists } from '@/lib/cosmic'
import { Playlist } from '@/types'
import Navigation from '@/components/Navigation'
import PlaylistCard from '@/components/PlaylistCard'
import { Plus } from 'lucide-react'

export default async function PlaylistsPage() {
  const playlists = await getPlaylists() as Playlist[]
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Playlists
            </h1>
            <p className="text-muted-foreground">
              Create and manage content playlists
            </p>
          </div>
          <a 
            href={`https://app.cosmicjs.com/buckets/${process.env.COSMIC_BUCKET_SLUG}/objects/playlists/new`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create Playlist
          </a>
        </div>
        
        {playlists.length === 0 ? (
          <div className="bg-secondary rounded-lg p-12 border border-border text-center">
            <p className="text-muted-foreground text-lg mb-4">No playlists found</p>
            <a 
              href={`https://app.cosmicjs.com/buckets/${process.env.COSMIC_BUCKET_SLUG}/objects/playlists/new`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
            >
              <Plus className="w-5 h-5" />
              Create your first playlist
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playlists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}