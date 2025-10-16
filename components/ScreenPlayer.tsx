'use client'

import { useState, useEffect } from 'react'
import { Display, ContentItem, Playlist } from '@/types'
import { Loader2 } from 'lucide-react'

interface ScreenPlayerProps {
  display: Display
}

export default function ScreenPlayer({ display }: ScreenPlayerProps) {
  const [currentContent, setCurrentContent] = useState<ContentItem | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [playlist, setPlaylist] = useState<ContentItem[]>([])
  
  useEffect(() => {
    // Load active playlist content
    const loadPlaylist = () => {
      const activePlaylist = display.metadata?.active_playlist
      
      if (!activePlaylist) {
        setIsLoading(false)
        return
      }
      
      // Check if active_playlist is a Playlist object or ContentItem
      if ('metadata' in activePlaylist) {
        const playlistData = activePlaylist as any
        
        if (playlistData.type === 'playlists' && playlistData.metadata?.content_items) {
          setPlaylist(playlistData.metadata.content_items)
          if (playlistData.metadata.content_items.length > 0) {
            setCurrentContent(playlistData.metadata.content_items[0])
          }
        } else if (playlistData.type === 'content-items') {
          setPlaylist([playlistData])
          setCurrentContent(playlistData)
        }
      }
      
      setIsLoading(false)
    }
    
    loadPlaylist()
  }, [display])
  
  useEffect(() => {
    if (!currentContent || playlist.length === 0) return
    
    const duration = (currentContent.metadata?.duration || 10) * 1000
    
    const timer = setTimeout(() => {
      const nextIndex = (currentIndex + 1) % playlist.length
      setCurrentIndex(nextIndex)
      setCurrentContent(playlist[nextIndex])
    }, duration)
    
    return () => clearTimeout(timer)
  }, [currentContent, currentIndex, playlist])
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading display...</p>
        </div>
      </div>
    )
  }
  
  if (!currentContent || playlist.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-semibold text-foreground mb-2">
            {display.metadata?.display_name || display.title}
          </p>
          <p className="text-muted-foreground">No content assigned to this display</p>
        </div>
      </div>
    )
  }
  
  const contentType = currentContent.metadata?.content_type?.key
  
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      {contentType === 'image' && currentContent.metadata?.media_file?.imgix_url && (
        <img
          src={`${currentContent.metadata.media_file.imgix_url}?w=3840&h=2160&fit=crop&auto=format,compress`}
          alt={currentContent.metadata?.content_title || currentContent.title}
          className="w-full h-screen object-cover animate-fade-in"
        />
      )}
      
      {contentType === 'video' && currentContent.metadata?.media_file?.url && (
        <video
          src={currentContent.metadata.media_file.url}
          autoPlay
          muted
          loop
          className="w-full h-screen object-cover"
        />
      )}
      
      {contentType === 'url' && currentContent.metadata?.web_url && (
        <iframe
          src={currentContent.metadata.web_url}
          className="w-full h-screen border-none"
          title={currentContent.metadata?.content_title || currentContent.title}
        />
      )}
      
      <div className="fixed bottom-4 right-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-lg text-sm text-foreground">
        {currentIndex + 1} / {playlist.length}
      </div>
    </div>
  )
}