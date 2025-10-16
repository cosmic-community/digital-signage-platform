import { NextResponse } from 'next/server'
import { generatePairingCode, createDisplay } from '@/lib/cosmic'

export async function POST() {
  try {
    const code = generatePairingCode()
    
    // Create a pending display with this pairing code
    const display = await createDisplay({
      title: `Display ${code}`,
      display_name: `Display ${code}`,
      pairing_code: code,
      status: 'pending',
      screen_resolution: '1920x1080',
      orientation: 'landscape'
    })
    
    return NextResponse.json({ 
      code,
      displayId: display.id
    })
  } catch (error) {
    console.error('Error generating pairing code:', error)
    return NextResponse.json(
      { error: 'Failed to generate pairing code' },
      { status: 500 }
    )
  }
}