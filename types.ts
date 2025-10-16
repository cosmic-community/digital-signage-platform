// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Select dropdown types - MUST match content model exactly
export type DisplayStatus = 'active' | 'paired' | 'offline' | 'pending';
export type ContentType = 'image' | 'video' | 'url';
export type TransitionEffect = 'none' | 'fade' | 'slide' | 'zoom';
export type Orientation = 'landscape' | 'portrait';

// Content Item interface
export interface ContentItem extends CosmicObject {
  type: 'content-items';
  metadata: {
    content_title: string;
    content_type: {
      key: ContentType;
      value: string;
    };
    media_file?: {
      url: string;
      imgix_url: string;
    };
    web_url?: string;
    duration: number;
    description?: string;
    tags?: string;
    enable: boolean;
  };
}

// Playlist interface
export interface Playlist extends CosmicObject {
  type: 'playlists';
  metadata: {
    playlist_name: string;
    content_items: ContentItem[];
    loop_playlist: boolean;
    transition_effect?: {
      key: TransitionEffect;
      value: string;
    };
    schedule_start?: string;
    schedule_end?: string;
    active: boolean;
  };
}

// Display interface
export interface Display extends CosmicObject {
  type: 'displays';
  metadata: {
    display_name: string;
    pairing_code: string;
    location?: string;
    status: {
      key: DisplayStatus;
      value: string;
    };
    screen_resolution?: string;
    orientation?: {
      key: Orientation;
      value: string;
    };
    active_playlist?: Playlist | ContentItem;
    last_connected?: string;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}

// Type guards
export function isContentItem(obj: CosmicObject): obj is ContentItem {
  return obj.type === 'content-items';
}

export function isPlaylist(obj: CosmicObject): obj is Playlist {
  return obj.type === 'playlists';
}

export function isDisplay(obj: CosmicObject): obj is Display {
  return obj.type === 'displays';
}

// Utility types
export type CreateContentItemData = Omit<ContentItem, 'id' | 'created_at' | 'modified_at'>;
export type CreatePlaylistData = Omit<Playlist, 'id' | 'created_at' | 'modified_at'>;
export type CreateDisplayData = Omit<Display, 'id' | 'created_at' | 'modified_at'>;

// WebSocket message types
export interface WebSocketMessage {
  type: 'content-update' | 'playlist-update' | 'display-status' | 'pairing-request' | 'pairing-success';
  data: any;
  displayId?: string;
  timestamp: string;
}

// Pairing code type
export interface PairingCode {
  code: string;
  displayId?: string;
  expiresAt: Date;
}