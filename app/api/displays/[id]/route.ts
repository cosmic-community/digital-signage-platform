// app/api/displays/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getDisplayById, updateDisplay } from '@/lib/cosmic'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const display = await getDisplayById(id)
    
    if (!display) {
      return NextResponse.json(
        { error: 'Display not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(display)
  } catch (error) {
    console.error('Error fetching display:', error)
    return NextResponse.json(
      { error: 'Failed to fetch display' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const updates = await request.json()
    
    const display = await updateDisplay(id, updates)
    
    return NextResponse.json(display)
  } catch (error) {
    console.error('Error updating display:', error)
    return NextResponse.json(
      { error: 'Failed to update display' },
      { status: 500 }
    )
  }
}