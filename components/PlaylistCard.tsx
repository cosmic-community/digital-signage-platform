import { Playlist } from '@/types'
import { List, Film, Repeat, Calendar } from 'lucide-react'

interface PlaylistCardProps {
  playlist: Playlist
}

export default function PlaylistCard({ playlist }: PlaylistCardProps) {
  const contentCount = playlist.metadata?.content_items?.length || 0
  const isActive = playlist.metadata?.active !== false
  const loopEnabled = playlist.metadata?.loop_playlist === true
  
  return (
    <div className={`bg-secondary rounded-lg p-6 border border-border hover:border-primary/50 transition-colors ${!isActive ? 'opacity-50' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
          <List className="w-7 h-7 text-primary" />
        </div>
        <div className={`px-2 py-1 rounded text-xs font-medium ${isActive ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'}`}>
          {isActive ? 'Active' : 'Inactive'}
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-foreground mb-2">
        {playlist.metadata?.playlist_name || playlist.title}
      </h3>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Film className="w-4 h-4" />
          {contentCount} content {contentCount === 1 ? 'item' : 'items'}
        </div>
        
        {loopEnabled && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Repeat className="w-4 h-4" />
            Loop enabled
          </div>
        )}
        
        {playlist.metadata?.transition_effect && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-4 h-4 flex items-center justify-center text-xs">✨</span>
            {playlist.metadata.transition_effect.value} transition
          </div>
        )}
        
        {playlist.metadata?.schedule_start && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            Scheduled
          </div>
        )}
      </div>
      
      {contentCount > 0 && (
        <div className="pt-4 border-t border-border">
          <div className="flex -space-x-2">
            {playlist.metadata?.content_items?.slice(0, 3).map((item, idx) => (
              <div
                key={item.id}
                className="w-10 h-10 rounded-full border-2 border-secondary bg-background overflow-hidden"
              >
                {item.metadata?.media_file?.imgix_url ? (
                  <img
                    src={`${item.metadata.media_file.imgix_url}?w=100&h=100&fit=crop&auto=format,compress`}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <Film className="w-5 h-5 text-primary" />
                  </div>
                )}
              </div>
            ))}
            {contentCount > 3 && (
              <div className="w-10 h-10 rounded-full border-2 border-secondary bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                +{contentCount - 3}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}