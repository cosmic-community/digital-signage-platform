import { Display } from '@/types'
import { Monitor, MapPin, Activity } from 'lucide-react'

interface DisplayListProps {
  displays: Display[]
}

export default function DisplayList({ displays }: DisplayListProps) {
  if (!displays || displays.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No displays found
      </div>
    )
  }
  
  return (
    <div className="space-y-4">
      {displays.slice(0, 5).map((display) => {
        const status = display.metadata?.status?.key || 'offline'
        const statusColor = status === 'active' ? 'text-success' : 
                           status === 'paired' ? 'text-warning' : 
                           'text-muted-foreground'
        
        return (
          <div
            key={display.id}
            className="flex items-center justify-between p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Monitor className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  {display.metadata?.display_name || display.title}
                </h3>
                {display.metadata?.location && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="w-3 h-3" />
                    {display.metadata.location}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Activity className={`w-4 h-4 ${statusColor}`} />
              <span className={`text-sm font-medium ${statusColor} capitalize`}>
                {display.metadata?.status?.value || 'Offline'}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}