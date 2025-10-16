import { ContentItem } from '@/types'
import { Film, Image, Globe, Clock } from 'lucide-react'

interface ContentItemCardProps {
  item: ContentItem
}

export default function ContentItemCard({ item }: ContentItemCardProps) {
  const contentType = item.metadata?.content_type?.key || 'image'
  const isEnabled = item.metadata?.enable !== false
  
  const getIcon = () => {
    switch (contentType) {
      case 'video':
        return Film
      case 'url':
        return Globe
      default:
        return Image
    }
  }
  
  const Icon = getIcon()
  
  return (
    <div className={`bg-secondary rounded-lg overflow-hidden border border-border hover:border-accent/50 transition-colors ${!isEnabled ? 'opacity-50' : ''}`}>
      <div className="relative aspect-video bg-background">
        {item.metadata?.media_file?.imgix_url ? (
          <img
            src={`${item.metadata.media_file.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={item.metadata?.content_title || item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon className="w-12 h-12 text-muted-foreground" />
          </div>
        )}
        
        <div className="absolute top-2 right-2 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-foreground">
          {item.metadata?.content_type?.value || 'Image'}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-2 line-clamp-1">
          {item.metadata?.content_title || item.title}
        </h3>
        
        {item.metadata?.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {item.metadata.description}
          </p>
        )}
        
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            {item.metadata?.duration || 0}s
          </div>
          
          <div className={`px-2 py-1 rounded text-xs font-medium ${isEnabled ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'}`}>
            {isEnabled ? 'Enabled' : 'Disabled'}
          </div>
        </div>
      </div>
    </div>
  )
}