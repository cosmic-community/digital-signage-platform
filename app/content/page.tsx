import { getContentItems } from '@/lib/cosmic'
import { ContentItem } from '@/types'
import Navigation from '@/components/Navigation'
import ContentItemCard from '@/components/ContentItemCard'
import { Plus } from 'lucide-react'

export default async function ContentPage() {
  const contentItems = await getContentItems() as ContentItem[]
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Content Library
            </h1>
            <p className="text-muted-foreground">
              Manage images, videos, and web content
            </p>
          </div>
          <a 
            href={`https://app.cosmicjs.com/buckets/${process.env.COSMIC_BUCKET_SLUG}/objects/content-items/new`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Content
          </a>
        </div>
        
        {contentItems.length === 0 ? (
          <div className="bg-secondary rounded-lg p-12 border border-border text-center">
            <p className="text-muted-foreground text-lg mb-4">No content items found</p>
            <a 
              href={`https://app.cosmicjs.com/buckets/${process.env.COSMIC_BUCKET_SLUG}/objects/content-items/new`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium"
            >
              <Plus className="w-5 h-5" />
              Add your first content item
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {contentItems.map((item) => (
              <ContentItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}