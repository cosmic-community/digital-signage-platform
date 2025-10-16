import { NextRequest, NextResponse } from 'next/server'
import { getDisplayByPairingCode } from '@/lib/cosmic'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const code = searchParams.get('code')
    
    if (!code) {
      return NextResponse.json(
        { error: 'Pairing code required' },
        { status: 400 }
      )
    }
    
    const display = await getDisplayByPairingCode(code)
    
    if (!display) {
      return NextResponse.json({ paired: false })
    }
    
    const isPaired = display.metadata?.status?.key === 'paired' || 
                     display.metadata?.status?.key === 'active'
    
    return NextResponse.json({
      paired: isPaired,
      displayId: display.id
    })
  } catch (error) {
    console.error('Error checking pairing status:', error)
    return NextResponse.json(
      { error: 'Failed to check pairing status' },
      { status: 500 }
    )
  }
}