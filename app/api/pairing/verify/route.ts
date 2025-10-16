import { NextRequest, NextResponse } from 'next/server'
import { getDisplayByPairingCode, updateDisplay } from '@/lib/cosmic'

export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json()
    
    if (!code || code.length !== 6) {
      return NextResponse.json(
        { success: false, error: 'Invalid pairing code' },
        { status: 400 }
      )
    }
    
    const display = await getDisplayByPairingCode(code)
    
    if (!display) {
      return NextResponse.json(
        { success: false, error: 'Display not found' },
        { status: 404 }
      )
    }
    
    // Update display status to paired
    await updateDisplay(display.id, {
      status: 'paired',
      last_connected: new Date().toISOString()
    })
    
    return NextResponse.json({
      success: true,
      displayId: display.id
    })
  } catch (error) {
    console.error('Error verifying pairing code:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to verify pairing code' },
      { status: 500 }
    )
  }
}