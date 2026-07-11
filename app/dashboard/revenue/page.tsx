'use client';

import { useEffect, useState, useMemo } from 'react';
import {
  DollarSign,
  TrendingUp,
  Music,
  Loader2,
  Download,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/shared/stat-card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAuth } from '@/components/providers/auth-provider';
import { supabase } from '@/lib/supabase/client';
import { Revenue, Track } from '@/lib/types';

const platformColors: Record<string, string> = {
  spotify: '#1DB954',
  apple_music: '#FA243C',
  youtube: '#FF0000',
  amazon: '#00A8E1',
  tidal: '#000000',
  deezer: '#FEAA2D',
};

export default function RevenuePage() {
  const { user } = useAuth();
  const [revenue, setRevenue] = useState<Revenue[]>([]);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [revRes, tracksRes] = await Promise.all([
        supabase.from('revenue').select('*').eq('artist_id', user.id).order('created_at', { ascending: false }),
        supabase.from('tracks').select('*').eq('artist_id', user.id),
      ]);
      setRevenue(revRes.data ?? []);
      setTracks(tracksRes.data ?? []);
      setLoading(false);
    })();
  }, [user]);

  const totalRevenue = revenue.reduce((sum, r) => sum + Number(r.amount), 0);
  const lastMonth = revenue.filter((r) => r.period === '2025-06').reduce((s, r) => s + Number(r.amount), 0);
  const thisMonth = revenue.filter((r) => r.period === '2025-07').reduce((s, r) => s + Number(r.amount), 0);
  const growth = lastMonth > 0 ? ((thisMonth - lastMonth) / lastMonth * 100) : 0;

  const monthlyData = useMemo(() => {
    const months: Record<string, number> = {};
    revenue.forEach((r) => {
      months[r.period] = (months[r.period] ?? 0) + Number(r.amount);
    });
    return Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-12)
      .map(([period, amount]) => ({ period, amount: Number(amount.toFixed(2)) }));
  }, [revenue]);

  const platformData = useMemo(() => {
    const platforms: Record<string, number> = {};
    revenue.forEach((r) => {
      platforms[r.platform] = (platforms[r.platform] ?? 0) + Number(r.amount);
    });
    return Object.entries(platforms).map(([platform, amount]) => ({
      platform: platform.replace('_', ' '),
      amount: Number(amount.toFixed(2)),
      color: platformColors[platform] ?? '#888',
    }));
  }, [revenue]);

  const trackRevenue = useMemo(() => {
    const byTrack: Record<string, number> = {};
    revenue.forEach((r) => {
      if (r.track_id) {
        byTrack[r.track_id] = (byTrack[r.track_id] ?? 0) + Number(r.amount);
      }
    });
    return Object.entries(byTrack)
      .map(([trackId, amount]) => ({
        title: tracks.find((t) => t.id === trackId)?.title ?? 'Unknown',
        amount: Number(amount.toFixed(2)),
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 10);
  }, [revenue, tracks]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold lg:text-3xl">Revenue Dashboard</h1>
          <p className="text-muted-foreground">
            Track your earnings across all platforms.
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={DollarSign} label="Total Revenue" value={`$${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} />
        <StatCard icon={TrendingUp} label="This Month" value={`$${thisMonth.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} trend={`${growth > 0 ? '+' : ''}${growth.toFixed(1)}%`} />
        <StatCard icon={Music} label="Revenue Sources" value={platformData.length} />
        <StatCard icon={DollarSign} label="Avg per Track" value={tracks.length > 0 ? `$${(totalRevenue / tracks.length).toFixed(2)}` : '$0.00'} />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Revenue Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            {monthlyData.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
                No revenue data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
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
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="hsl(var(--primary))"
                    fill="url(#revGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">By Platform</CardTitle>
          </CardHeader>
          <CardContent>
            {platformData.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
                No platform data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={platformData}
                    dataKey="amount"
                    nameKey="platform"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    innerRadius={40}
                    paddingAngle={2}
                  >
                    {platformData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top Tracks by Revenue */}
      <Card className="border-border/40">
        <CardHeader>
          <CardTitle className="text-lg">Top Tracks by Revenue</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {trackRevenue.length === 0 ? (
            <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
              No track revenue data yet
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rank</TableHead>
                  <TableHead>Track</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trackRevenue.map((track, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">#{i + 1}</TableCell>
                    <TableCell className="text-sm">{track.title}</TableCell>
                    <TableCell className="text-right font-medium">
                      ${track.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
