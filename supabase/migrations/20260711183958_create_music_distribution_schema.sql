/*
# MS SAW Music Distribution - Core Schema

## Overview
Creates the full database schema for a music distribution platform where artists
register, upload music (singles & albums), manage tracks, and view revenue/royalties/analytics.
Admins manage the platform via a separate dashboard.

## New Tables
1. profiles — artist metadata extending auth.users
2. albums — album/EP/single collections
3. tracks — individual songs
4. revenue — per-track revenue entries
5. royalties — royalty payout records
6. analytics_events — streaming/listener events
7. contact_messages — contact form submissions (public insert, admin read)

## Security (RLS)
- profiles: owner-scoped CRUD + admin read all
- albums, tracks, revenue, royalties, analytics_events: owner-scoped CRUD, admin read all
- contact_messages: public INSERT, admin-only SELECT/DELETE
- All owner columns default to auth.uid()
*/

-- PROFILES
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  artist_name text UNIQUE,
  bio text,
  avatar_url text,
  location text,
  website text,
  is_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin));

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- ALBUMS
CREATE TABLE IF NOT EXISTS albums (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  type text NOT NULL DEFAULT 'album' CHECK (type IN ('album','ep','single')),
  release_date date,
  cover_art_url text,
  description text,
  genre text,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','pending_review','approved','rejected','live')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE albums ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_albums" ON albums;
CREATE POLICY "select_own_albums" ON albums FOR SELECT
  TO authenticated USING (artist_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin));

DROP POLICY IF EXISTS "insert_own_albums" ON albums;
CREATE POLICY "insert_own_albums" ON albums FOR INSERT
  TO authenticated WITH CHECK (artist_id = auth.uid());

DROP POLICY IF EXISTS "update_own_albums" ON albums;
CREATE POLICY "update_own_albums" ON albums FOR UPDATE
  TO authenticated USING (artist_id = auth.uid()) WITH CHECK (artist_id = auth.uid());

DROP POLICY IF EXISTS "delete_own_albums" ON albums;
CREATE POLICY "delete_own_albums" ON albums FOR DELETE
  TO authenticated USING (artist_id = auth.uid());

-- TRACKS
CREATE TABLE IF NOT EXISTS tracks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  album_id uuid REFERENCES albums(id) ON DELETE SET NULL,
  title text NOT NULL,
  audio_file_url text,
  duration integer DEFAULT 0,
  genre text,
  explicit boolean NOT NULL DEFAULT false,
  lyrics text,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','pending_review','approved','rejected','live')),
  play_count integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_tracks" ON tracks;
CREATE POLICY "select_own_tracks" ON tracks FOR SELECT
  TO authenticated USING (artist_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin));

DROP POLICY IF EXISTS "insert_own_tracks" ON tracks;
CREATE POLICY "insert_own_tracks" ON tracks FOR INSERT
  TO authenticated WITH CHECK (artist_id = auth.uid());

DROP POLICY IF EXISTS "update_own_tracks" ON tracks;
CREATE POLICY "update_own_tracks" ON tracks FOR UPDATE
  TO authenticated USING (artist_id = auth.uid()) WITH CHECK (artist_id = auth.uid());

DROP POLICY IF EXISTS "delete_own_tracks" ON tracks;
CREATE POLICY "delete_own_tracks" ON tracks FOR DELETE
  TO authenticated USING (artist_id = auth.uid());

-- REVENUE
CREATE TABLE IF NOT EXISTS revenue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  track_id uuid REFERENCES tracks(id) ON DELETE SET NULL,
  platform text NOT NULL,
  amount numeric(12,2) NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'USD',
  period text NOT NULL,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE revenue ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_revenue" ON revenue;
CREATE POLICY "select_own_revenue" ON revenue FOR SELECT
  TO authenticated USING (artist_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin));

DROP POLICY IF EXISTS "insert_own_revenue" ON revenue;
CREATE POLICY "insert_own_revenue" ON revenue FOR INSERT
  TO authenticated WITH CHECK (artist_id = auth.uid());

DROP POLICY IF EXISTS "update_own_revenue" ON revenue;
CREATE POLICY "update_own_revenue" ON revenue FOR UPDATE
  TO authenticated USING (artist_id = auth.uid()) WITH CHECK (artist_id = auth.uid());

DROP POLICY IF EXISTS "delete_own_revenue" ON revenue;
CREATE POLICY "delete_own_revenue" ON revenue FOR DELETE
  TO authenticated USING (artist_id = auth.uid());

-- ROYALTIES
CREATE TABLE IF NOT EXISTS royalties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  amount numeric(12,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','processing','paid','failed')),
  period text NOT NULL,
  method text,
  created_at timestamptz DEFAULT now(),
  paid_at timestamptz
);
ALTER TABLE royalties ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_royalties" ON royalties;
CREATE POLICY "select_own_royalties" ON royalties FOR SELECT
  TO authenticated USING (artist_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin));

DROP POLICY IF EXISTS "insert_own_royalties" ON royalties;
CREATE POLICY "insert_own_royalties" ON royalties FOR INSERT
  TO authenticated WITH CHECK (artist_id = auth.uid());

DROP POLICY IF EXISTS "update_own_royalties" ON royalties;
CREATE POLICY "update_own_royalties" ON royalties FOR UPDATE
  TO authenticated USING (artist_id = auth.uid()) WITH CHECK (artist_id = auth.uid());

DROP POLICY IF EXISTS "delete_own_royalties" ON royalties;
CREATE POLICY "delete_own_royalties" ON royalties FOR DELETE
  TO authenticated USING (artist_id = auth.uid());

-- ANALYTICS EVENTS
CREATE TABLE IF NOT EXISTS analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  track_id uuid REFERENCES tracks(id) ON DELETE SET NULL,
  event_type text NOT NULL CHECK (event_type IN ('stream','save','share','follow')),
  country text,
  platform text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_analytics" ON analytics_events;
CREATE POLICY "select_own_analytics" ON analytics_events FOR SELECT
  TO authenticated USING (artist_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin));

DROP POLICY IF EXISTS "insert_own_analytics" ON analytics_events;
CREATE POLICY "insert_own_analytics" ON analytics_events FOR INSERT
  TO authenticated WITH CHECK (artist_id = auth.uid());

DROP POLICY IF EXISTS "delete_own_analytics" ON analytics_events;
CREATE POLICY "delete_own_analytics" ON analytics_events FOR DELETE
  TO authenticated USING (artist_id = auth.uid());

-- CONTACT MESSAGES
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_insert_contact" ON contact_messages;
CREATE POLICY "public_insert_contact" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_select_contact" ON contact_messages;
CREATE POLICY "admin_select_contact" ON contact_messages FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin));

DROP POLICY IF EXISTS "admin_delete_contact" ON contact_messages;
CREATE POLICY "admin_delete_contact" ON contact_messages FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin));

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_albums_artist ON albums(artist_id);
CREATE INDEX IF NOT EXISTS idx_tracks_artist ON tracks(artist_id);
CREATE INDEX IF NOT EXISTS idx_tracks_album ON tracks(album_id);
CREATE INDEX IF NOT EXISTS idx_revenue_artist ON revenue(artist_id);
CREATE INDEX IF NOT EXISTS idx_revenue_track ON revenue(track_id);
CREATE INDEX IF NOT EXISTS idx_royalties_artist ON royalties(artist_id);
CREATE INDEX IF NOT EXISTS idx_analytics_artist ON analytics_events(artist_id);
CREATE INDEX IF NOT EXISTS idx_analytics_track ON analytics_events(track_id);

-- updated_at trigger function
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS profiles_updated_at ON profiles;
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION handle_updated_at();

DROP TRIGGER IF EXISTS albums_updated_at ON albums;
CREATE TRIGGER albums_updated_at BEFORE UPDATE ON albums FOR EACH ROW EXECUTE FUNCTION handle_updated_at();

DROP TRIGGER IF EXISTS tracks_updated_at ON tracks;
CREATE TRIGGER tracks_updated_at BEFORE UPDATE ON tracks FOR EACH ROW EXECUTE FUNCTION handle_updated_at();
