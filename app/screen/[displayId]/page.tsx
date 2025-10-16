// app/screen/[displayId]/page.tsx
import { getDisplayById } from '@/lib/cosmic'
import { Display } from '@/types'
import ScreenPlayer from '@/components/ScreenPlayer'
import { notFound } from 'next/navigation'

export default async function DisplayScreenPage({ 
  params 
}: { 
  params: Promise<{ displayId: string }> 
}) {
  const { displayId } = await params
  const display = await getDisplayById(displayId) as Display | null
  
  if (!display) {
    notFound()
  }
  
  return <ScreenPlayer display={display} />
}