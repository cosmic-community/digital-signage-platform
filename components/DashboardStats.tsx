import { Display, Playlist, ContentItem } from '@/types'
import { Monitor, Film, List, TrendingUp } from 'lucide-react'

interface DashboardStatsProps {
  displays: Display[]
  playlists: Playlist[]
  contentItems: ContentItem[]
}

export default function DashboardStats({ displays, playlists, contentItems }: DashboardStatsProps) {
  const activeDisplays = displays.filter(d => d.metadata?.status?.key === 'active').length
  const activePlaylists = playlists.filter(p => p.metadata?.active === true).length
  
  const stats = [
    {
      label: 'Active Displays',
      value: activeDisplays,
      total: displays.length,
      icon: Monitor,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      label: 'Content Items',
      value: contentItems.length,
      total: contentItems.length,
      icon: Film,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
    {
      label: 'Active Playlists',
      value: activePlaylists,
      total: playlists.length,
      icon: List,
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      label: 'Sync Status',
      value: '99.9%',
      total: 'Uptime',
      icon: TrendingUp,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
  ]
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        
        return (
          <div
            key={stat.label}
            className="bg-secondary rounded-lg p-6 border border-border"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground text-sm">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                {typeof stat.total === 'number' && (
                  <p className="text-muted-foreground text-sm">/ {stat.total}</p>
                )}
                {typeof stat.total === 'string' && (
                  <p className="text-muted-foreground text-sm">{stat.total}</p>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}