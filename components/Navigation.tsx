'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Monitor, Film, List, Home, Code } from 'lucide-react'

export default function Navigation() {
  const pathname = usePathname()
  
  const links = [
    { href: '/', label: 'Dashboard', icon: Home },
    { href: '/displays', label: 'Displays', icon: Monitor },
    { href: '/content', label: 'Content', icon: Film },
    { href: '/playlists', label: 'Playlists', icon: List },
  ]
  
  return (
    <nav className="bg-secondary border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Monitor className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Digital Signage
              </span>
            </Link>
            
            <div className="flex items-center gap-1">
              {links.map((link) => {
                const Icon = link.icon
                const isActive = pathname === link.href
                
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-2 ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                )
              })}
            </div>
          </div>
          
          <Link
            href="/pair"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-colors"
          >
            <Code className="w-4 h-4" />
            Pair Display
          </Link>
        </div>
      </div>
    </nav>
  )
}