import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all displays with active playlists
export async function getDisplays() {
  try {
    const response = await cosmic.objects
      .find({ type: 'displays' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch displays');
  }
}

// Fetch single display by ID
export async function getDisplayById(id: string) {
  try {
    const response = await cosmic.objects
      .findOne({ id })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch display');
  }
}

// Fetch display by pairing code
export async function getDisplayByPairingCode(code: string) {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'displays',
        'metadata.pairing_code': code
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects[0] || null;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch display by pairing code');
  }
}

// Fetch all content items
export async function getContentItems() {
  try {
    const response = await cosmic.objects
      .find({ type: 'content-items' })
      .props(['id', 'title', 'slug', 'metadata']);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch content items');
  }
}

// Fetch all playlists with content items
export async function getPlaylists() {
  try {
    const response = await cosmic.objects
      .find({ type: 'playlists' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch playlists');
  }
}

// Create new display
export async function createDisplay(data: {
  title: string;
  display_name: string;
  pairing_code: string;
  location?: string;
  status: string;
  screen_resolution?: string;
  orientation?: string;
}) {
  try {
    const response = await cosmic.objects.insertOne({
      type: 'displays',
      title: data.title,
      metadata: {
        display_name: data.display_name,
        pairing_code: data.pairing_code,
        location: data.location || '',
        status: { key: data.status, value: data.status === 'active' ? 'Active' : data.status === 'paired' ? 'Paired' : data.status === 'offline' ? 'Offline' : 'Pending Pairing' },
        screen_resolution: data.screen_resolution || '',
        orientation: data.orientation ? { key: data.orientation, value: data.orientation === 'landscape' ? 'Landscape' : 'Portrait' } : { key: 'landscape', value: 'Landscape' },
        last_connected: new Date().toISOString()
      }
    });
    
    return response.object;
  } catch (error) {
    console.error('Error creating display:', error);
    throw new Error('Failed to create display');
  }
}

// Update display status and active playlist
export async function updateDisplay(id: string, updates: {
  status?: string;
  active_playlist?: string;
  last_connected?: string;
}) {
  try {
    const metadata: Record<string, any> = {};
    
    if (updates.status) {
      metadata.status = { 
        key: updates.status, 
        value: updates.status === 'active' ? 'Active' : updates.status === 'paired' ? 'Paired' : updates.status === 'offline' ? 'Offline' : 'Pending Pairing'
      };
    }
    
    if (updates.active_playlist) {
      metadata.active_playlist = updates.active_playlist;
    }
    
    if (updates.last_connected) {
      metadata.last_connected = updates.last_connected;
    }
    
    const response = await cosmic.objects.updateOne(id, { metadata });
    return response.object;
  } catch (error) {
    console.error('Error updating display:', error);
    throw new Error('Failed to update display');
  }
}

// Generate unique 6-digit pairing code
export function generatePairingCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}