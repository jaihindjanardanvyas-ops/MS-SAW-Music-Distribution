'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Music,
  Disc3,
  DollarSign,
  Headphones,
  Upload,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/shared/stat-card';
import { useAuth } from '@/components/providers/auth-provider';
import { supabase } from '@/lib/supabase/client';
import { Track, Album, Revenue } from '@/lib/types';

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [revenue, setRevenue] = useState<Revenue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    (async () => {
      const [tracksRes, albumsRes, revenueRes] = await Promise.all([
        supabase.from('tracks').select('*').eq('artist_id', user.id).order('created_at', { ascending: false }),
        supabase.from('albums').select('*').eq('artist_id', user.id).order('created_at', { ascending: false }),
        supabase.from('revenue').select('*').eq('artist_id', user.id).order('created_at', { ascending: false }),
      ]);

      setTracks(tracksRes.data ?? []);
      setAlbums(albumsRes.data ?? []);
      setRevenue(revenueRes.data ?? []);
      setLoading(false);
    })();
  }, [user]);

  const totalRevenue = revenue.reduce((sum, r) => sum + Number(r.amount), 0);
  const totalPlays = tracks.reduce((sum, t) => sum + t.play_count, 0);
  const liveTracks = tracks.filter((t) => t.status === 'live').length;

  const recentTracks = tracks.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold lg:text-3xl">
            Welcome back, {profile?.artist_name ?? profile?.full_name ?? 'Artist'}
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your music.
          </p>
        </div>
        <Button asChild className="gradient-bg glow">
          <Link href="/dashboard/upload">
            <Upload className="mr-2 h-4 w-4" />
            Upload New Track
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Music} label="Total Tracks" value={loading ? '—' : tracks.length} />
        <StatCard icon={Disc3} label="Albums & EPs" value={loading ? '—' : albums.length} />
        <StatCard icon={Headphones} label="Total Streams" value={loading ? '—' : totalPlays.toLocaleString()} trend="+12%" />
        <StatCard icon={DollarSign} label="Total Revenue" value={loading ? '—' : `$${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} trend="+18%" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Tracks */}
        <Card className="lg:col-span-2 border-border/40">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Tracks</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/tracks">
                View All
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-16 animate-pulse rounded-lg bg-muted" />
                ))}
              </div>
            ) : recentTracks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Music className="h-10 w-10 text-muted-foreground/50" />
                <p className="mt-3 text-sm text-muted-foreground">
                  No tracks yet. Upload your first track to get started.
                </p>
                <Button asChild className="mt-4 gradient-bg">
                  <Link href="/dashboard/upload">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Track
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {recentTracks.map((track) => (
                  <div
                    key={track.id}
                    className="flex items-center gap-3 rounded-lg border border-border/40 p-3 transition-colors hover:bg-muted/30"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-bg">
                      <Music className="h-5 w-5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{track.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {track.genre ?? 'Unknown genre'} · {track.play_count.toLocaleString()} plays
                      </p>
                    </div>
                    <Badge
                      variant={track.status === 'live' ? 'default' : 'secondary'}
                      className="capitalize"
                    >
                      {track.status.replace('_', ' ')}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { icon: Upload, label: 'Upload New Track', href: '/dashboard/upload', desc: 'Add a single track' },
              { icon: Disc3, label: 'Create Release', href: '/dashboard/releases', desc: 'Album, EP, or single' },
              { icon: TrendingUp, label: 'View Analytics', href: '/dashboard/analytics', desc: 'Track performance' },
              { icon: DollarSign, label: 'Check Revenue', href: '/dashboard/revenue', desc: 'Earnings overview' },
            ].map((action, i) => (
              <Link
                key={i}
                href={action.href}
                className="flex items-center gap-3 rounded-lg border border-border/40 p-3 transition-colors hover:border-primary/40 hover:bg-muted/30"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <action.icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{action.label}</p>
                  <p className="text-xs text-muted-foreground">{action.desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Live Status Summary */}
      <Card className="border-border/40">
        <CardHeader>
          <CardTitle className="text-lg">Release Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Live', count: liveTracks, color: 'text-success' },
              { label: 'Pending Review', count: tracks.filter((t) => t.status === 'pending_review').length, color: 'text-warning' },
              { label: 'Draft', count: tracks.filter((t) => t.status === 'draft').length, color: 'text-muted-foreground' },
              { label: 'Rejected', count: tracks.filter((t) => t.status === 'rejected').length, color: 'text-destructive' },
            ].map((status, i) => (
              <div key={i} className="rounded-lg border border-border/40 p-4 text-center">
                <p className={`text-2xl font-bold ${status.color}`}>{status.count}</p>
                <p className="text-sm text-muted-foreground">{status.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
