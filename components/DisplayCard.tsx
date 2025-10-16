import { Display } from '@/types'
import { Monitor, MapPin, Activity, Calendar, Maximize } from 'lucide-react'
import Link from 'next/link'

interface DisplayCardProps {
  display: Display
}

export default function DisplayCard({ display }: DisplayCardProps) {
  const status = display.metadata?.status?.key || 'offline'
  const statusColor = status === 'active' ? 'bg-success' : 
                     status === 'paired' ? 'bg-warning' : 
                     'bg-muted-foreground'
  
  return (
    <div className="bg-secondary rounded-lg p-6 border border-border hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
          <Monitor className="w-7 h-7 text-primary" />
        </div>
        <div className={`w-3 h-3 rounded-full ${statusColor}`} />
      </div>
      
      <h3 className="text-xl font-semibold text-foreground mb-2">
        {display.metadata?.display_name || display.title}
      </h3>
      
      <div className="space-y-2 mb-4">
        {display.metadata?.location && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            {display.metadata.location}
          </div>
        )}
        
        {display.metadata?.screen_resolution && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Maximize className="w-4 h-4" />
            {display.metadata.screen_resolution}
          </div>
        )}
        
        {display.metadata?.last_connected && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            {new Date(display.metadata.last_connected).toLocaleDateString()}
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-2 pt-4 border-t border-border">
        <div className="flex items-center gap-2 flex-1">
          <Activity className={`w-4 h-4 ${statusColor === 'bg-success' ? 'text-success' : statusColor === 'bg-warning' ? 'text-warning' : 'text-muted-foreground'}`} />
          <span className="text-sm font-medium text-muted-foreground capitalize">
            {display.metadata?.status?.value || 'Offline'}
          </span>
        </div>
        
        {(status === 'active' || status === 'paired') && (
          <Link
            href={`/screen/${display.id}`}
            className="text-sm text-primary hover:text-primary/80 font-medium"
          >
            View Screen →
          </Link>
        )}
      </div>
    </div>
  )
}