'use client';

import { useEffect, useState } from 'react';
import {
  Users,
  Music,
  Disc3,
  DollarSign,
  Loader2,
  TrendingUp,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/shared/stat-card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { supabase } from '@/lib/supabase/client';
import { Profile, Track } from '@/lib/types';

export default function AdminPage() {
  const [artists, setArtists] = useState<Profile[]>([]);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [revenue, setRevenue] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [artistsRes, tracksRes, revenueRes] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: false }),
        supabase.from('tracks').select('*').order('created_at', { ascending: false }).limit(10),
        supabase.from('revenue').select('amount, period'),
      ]);
      setArtists(artistsRes.data ?? []);
      setTracks(tracksRes.data ?? []);
      setRevenue(revenueRes.data ?? []);
      setLoading(false);
    })();
  }, []);

  const totalRevenue = revenue.reduce((s, r) => s + Number(r.amount), 0);
  const pendingTracks = tracks.filter((t) => t.status === 'pending_review').length;

  const monthlyData = revenue.reduce((acc: Record<string, number>, r) => {
    acc[r.period] = (acc[r.period] ?? 0) + Number(r.amount);
    return acc;
  }, {});
  const chartData = Object.entries(monthlyData)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-12)
    .map(([period, amount]) => ({ period, amount: Number(amount.toFixed(2)) }));

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold lg:text-3xl">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Platform overview and management.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total Artists" value={artists.length} trend="+8%" />
        <StatCard icon={Music} label="Total Tracks" value={tracks.length} trend="+12%" />
        <StatCard icon={DollarSign} label="Platform Revenue" value={`$${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} trend="+18%" />
        <StatCard icon={Clock} label="Pending Reviews" value={pendingTracks} />
      </div>

      {/* Revenue Chart */}
      <Card className="border-border/40">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="h-5 w-5 text-primary" />
            Platform Revenue
          </CardTitle>
        </CardHeader>
        <CardContent>
          {chartData.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
              No revenue data yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="adminRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="period" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Area type="monotone" dataKey="amount" stroke="hsl(var(--primary))" fill="url(#adminRev)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Artists */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Recent Artists</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {artists.length === 0 ? (
              <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
                No artists yet
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Artist</TableHead>
                    <TableHead>Joined</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {artists.slice(0, 5).map((artist) => (
                    <TableRow key={artist.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full gradient-bg text-xs font-bold text-white">
                            {artist.artist_name?.[0]?.toUpperCase() ?? artist.full_name?.[0]?.toUpperCase() ?? 'A'}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{artist.artist_name ?? artist.full_name ?? 'Unknown'}</p>
                            <p className="text-xs text-muted-foreground">{artist.is_admin ? 'Admin' : 'Artist'}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(artist.created_at).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Recent Tracks */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Recent Tracks</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {tracks.length === 0 ? (
              <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
                No tracks yet
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Track</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tracks.slice(0, 5).map((track) => (
                    <TableRow key={track.id}>
                      <TableCell className="text-sm font-medium">{track.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {track.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
