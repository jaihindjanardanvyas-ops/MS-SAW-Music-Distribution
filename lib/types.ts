export type AlbumType = 'album' | 'ep' | 'single';
export type ReleaseStatus = 'draft' | 'pending_review' | 'approved' | 'rejected' | 'live';
export type RoyaltyStatus = 'pending' | 'processing' | 'paid' | 'failed';
export type EventType = 'stream' | 'save' | 'share' | 'follow';

export interface Profile {
  id: string;
  full_name: string | null;
  artist_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  location: string | null;
  website: string | null;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

export interface Album {
  id: string;
  artist_id: string;
  title: string;
  type: AlbumType;
  release_date: string | null;
  cover_art_url: string | null;
  description: string | null;
  genre: string | null;
  status: ReleaseStatus;
  created_at: string;
  updated_at: string;
}

export interface Track {
  id: string;
  artist_id: string;
  album_id: string | null;
  title: string;
  audio_file_url: string | null;
  duration: number;
  genre: string | null;
  explicit: boolean;
  lyrics: string | null;
  status: ReleaseStatus;
  play_count: number;
  created_at: string;
  updated_at: string;
}

export interface Revenue {
  id: string;
  artist_id: string;
  track_id: string | null;
  platform: string;
  amount: number;
  currency: string;
  period: string;
  created_at: string;
}

export interface Royalty {
  id: string;
  artist_id: string;
  amount: number;
  status: RoyaltyStatus;
  period: string;
  method: string | null;
  created_at: string;
  paid_at: string | null;
}

export interface AnalyticsEvent {
  id: string;
  artist_id: string;
  track_id: string | null;
  event_type: EventType;
  country: string | null;
  platform: string | null;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  created_at: string;
}
