'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Music,
  Disc3,
  Search,
  Loader2,
  Plus,
  Library,
  Clock,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/components/providers/auth-provider';
import { supabase } from '@/lib/supabase/client';
import { Track, Album } from '@/lib/types';

export default function CatalogPage() {
  const { user } = useAuth();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'tracks' | 'albums'>('tracks');
  const [genreFilter, setGenreFilter] = useState('all');

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [tracksRes, albumsRes] = await Promise.all([
        supabase.from('tracks').select('*').eq('artist_id', user.id).order('created_at', { ascending: false }),
        supabase.from('albums').select('*').eq('artist_id', user.id).order('created_at', { ascending: false }),
      ]);
      setTracks(tracksRes.data ?? []);
      setAlbums(albumsRes.data ?? []);
      setLoading(false);
    })();
  }, [user]);

  const allGenres = Array.from(
    new Set([
      ...tracks.map((t) => t.genre).filter(Boolean),
      ...albums.map((a) => a.genre).filter(Boolean),
    ] as string[])
  );

  const filteredTracks = tracks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genreFilter === 'all' || t.genre === genreFilter;
    return matchesSearch && matchesGenre;
  });

  const filteredAlbums = albums.filter((a) => {
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genreFilter === 'all' || a.genre === genreFilter;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold lg:text-3xl">Music Catalog</h1>
          <p className="text-muted-foreground">
            Browse your complete music collection.
          </p>
        </div>
        <Button asChild className="gradient-bg glow">
          <Link href="/dashboard/upload">
            <Plus className="mr-2 h-4 w-4" />
            Add Music
          </Link>
        </Button>
      </div>

      {/* View Toggle & Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="inline-flex rounded-lg border border-border/40 p-1">
          <button
            onClick={() => setView('tracks')}
            className={`flex items-center gap-2 rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
              view === 'tracks' ? 'gradient-bg text-white' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Music className="h-4 w-4" />
            Tracks
          </button>
          <button
            onClick={() => setView('albums')}
            className={`flex items-center gap-2 rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
              view === 'albums' ? 'gradient-bg text-white' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Disc3 className="h-4 w-4" />
            Albums
          </button>
        </div>

        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Select value={genreFilter} onValueChange={setGenreFilter}>
          <SelectTrigger className="w-full lg:w-48">
            <SelectValue placeholder="All genres" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Genres</SelectItem>
            {allGenres.map((g) => (
              <SelectItem key={g} value={g as string}>
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : view === 'tracks' ? (
        filteredTracks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Library className="h-12 w-12 text-muted-foreground/50" />
            <p className="mt-4 text-sm text-muted-foreground">
              No tracks in your catalog yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTracks.map((track) => (
              <Card key={track.id} className="group overflow-hidden border-border/40 transition-all hover:border-primary/40 hover:glow">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  {track.album_id ? (
                    albums.find((a) => a.id === track.album_id)?.cover_art_url ? (
                      <img
                        src={albums.find((a) => a.id === track.album_id)?.cover_art_url!}
                        alt={track.title}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center gradient-bg">
                        <Music className="h-12 w-12 text-white/80" />
                      </div>
                    )
                  ) : (
                    <div className="flex h-full w-full items-center justify-center gradient-bg">
                      <Music className="h-12 w-12 text-white/80" />
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-end justify-between p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                    <Badge
                      variant="outline"
                      className="capitalize bg-white/20 text-white border-white/30"
                    >
                      {track.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-3">
                  <p className="truncate text-sm font-medium">{track.title}</p>
                  <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{track.genre ?? 'Unknown'}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )
      ) : filteredAlbums.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Disc3 className="h-12 w-12 text-muted-foreground/50" />
            <p className="mt-4 text-sm text-muted-foreground">
              No albums in your catalog yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAlbums.map((album) => (
              <Card key={album.id} className="group overflow-hidden border-border/40 transition-all hover:border-primary/40 hover:glow">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  {album.cover_art_url ? (
                    <img
                      src={album.cover_art_url}
                      alt={album.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center gradient-bg">
                      <Disc3 className="h-12 w-12 text-white/80" />
                    </div>
                  )}
                </div>
                <CardContent className="p-3">
                  <p className="truncate text-sm font-medium">{album.title}</p>
                  <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="capitalize">{album.type}</span>
                    <Badge variant="outline" className="capitalize text-xs">
                      {album.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
    </div>
  );
}
