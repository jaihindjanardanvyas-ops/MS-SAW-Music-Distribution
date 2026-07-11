'use client';

import { useEffect, useState, useMemo } from 'react';
import {
  Headphones,
  Users,
  Heart,
  Share2,
  TrendingUp,
  Globe,
  Loader2,
  Music,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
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
import { StatCard } from '@/components/shared/stat-card';
import { useAuth } from '@/components/providers/auth-provider';
import { supabase } from '@/lib/supabase/client';
import { AnalyticsEvent, Track } from '@/lib/types';

const eventIcons: Record<string, any> = {
  stream: Headphones,
  save: Heart,
  share: Share2,
  follow: Users,
};

const eventColors: Record<string, string> = {
  stream: 'hsl(var(--primary))',
  save: 'hsl(var(--accent))',
  share: 'hsl(var(--chart-3))',
  follow: 'hsl(var(--chart-4))',
};

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [eventsRes, tracksRes] = await Promise.all([
        supabase.from('analytics_events').select('*').eq('artist_id', user.id).order('created_at', { ascending: false }).limit(1000),
        supabase.from('tracks').select('*').eq('artist_id', user.id),
      ]);
      setEvents(eventsRes.data ?? []);
      setTracks(tracksRes.data ?? []);
      setLoading(false);
    })();
  }, [user]);

  const totalStreams = events.filter((e) => e.event_type === 'stream').length;
  const totalSaves = events.filter((e) => e.event_type === 'save').length;
  const totalShares = events.filter((e) => e.event_type === 'share').length;
  const totalFollows = events.filter((e) => e.event_type === 'follow').length;

  const timelineData = useMemo(() => {
    const days: Record<string, Record<string, number>> = {};
    events.forEach((e) => {
      const date = new Date(e.created_at).toISOString().split('T')[0];
      if (!days[date]) days[date] = { stream: 0, save: 0, share: 0, follow: 0 };
      days[date][e.event_type]++;
    });
    return Object.entries(days)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-30)
      .map(([date, counts]) => ({ date: date.slice(5), ...counts }));
  }, [events]);

  const countryData = useMemo(() => {
    const countries: Record<string, number> = {};
    events.forEach((e) => {
      if (e.country) countries[e.country] = (countries[e.country] ?? 0) + 1;
    });
    return Object.entries(countries)
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [events]);

  const platformData = useMemo(() => {
    const platforms: Record<string, number> = {};
    events.forEach((e) => {
      if (e.platform) platforms[e.platform] = (platforms[e.platform] ?? 0) + 1;
    });
    return Object.entries(platforms).map(([platform, count]) => ({
      platform: platform.replace('_', ' '),
      count,
    }));
  }, [events]);

  const topTracks = useMemo(() => {
    return [...tracks].sort((a, b) => b.play_count - a.play_count).slice(0, 5);
  }, [tracks]);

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
        <h1 className="text-2xl font-bold lg:text-3xl">Analytics</h1>
        <p className="text-muted-foreground">
          Deep insights into your audience and performance.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Headphones} label="Total Streams" value={totalStreams.toLocaleString()} trend="+15%" />
        <StatCard icon={Heart} label="Saves" value={totalSaves.toLocaleString()} trend="+8%" />
        <StatCard icon={Share2} label="Shares" value={totalShares.toLocaleString()} trend="+22%" />
        <StatCard icon={Users} label="New Followers" value={totalFollows.toLocaleString()} trend="+10%" />
      </div>

      {/* Timeline Chart */}
      <Card className="border-border/40">
        <CardHeader>
          <CardTitle className="text-lg">Engagement Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          {timelineData.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
              No analytics data yet. Data will appear as your tracks get streams.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={timelineData}>
                <defs>
                  {Object.entries(eventColors).map(([key, color]) => (
                    <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={color} stopOpacity={0.6} />
                      <stop offset="95%" stopColor={color} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="stream" stroke={eventColors.stream} fill={`url(#grad-stream)`} strokeWidth={2} />
                <Area type="monotone" dataKey="save" stroke={eventColors.save} fill={`url(#grad-save)`} strokeWidth={2} />
                <Area type="monotone" dataKey="share" stroke={eventColors.share} fill={`url(#grad-share)`} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Countries */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Globe className="h-5 w-5 text-primary" />
              Top Countries
            </CardTitle>
          </CardHeader>
          <CardContent>
            {countryData.length === 0 ? (
              <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
                No country data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={countryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                  <YAxis type="category" dataKey="country" stroke="hsl(var(--muted-foreground))" fontSize={11} width={40} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Platform Distribution */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="h-5 w-5 text-accent" />
              Platform Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            {platformData.length === 0 ? (
              <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
                No platform data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={platformData}
                    dataKey="count"
                    nameKey="platform"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    innerRadius={40}
                    paddingAngle={2}
                  >
                    {platformData.map((_, i) => (
                      <Cell key={i} fill={`hsl(var(--chart-${(i % 5) + 1}))`} />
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

      {/* Top Tracks */}
      <Card className="border-border/40">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Music className="h-5 w-5 text-primary" />
            Top Performing Tracks
          </CardTitle>
        </CardHeader>
        <CardContent>
          {topTracks.length === 0 ? (
            <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
              No track data yet
            </div>
          ) : (
            <div className="space-y-3">
              {topTracks.map((track, i) => (
                <div key={track.id} className="flex items-center gap-4">
                  <span className="w-6 text-sm font-bold text-muted-foreground">#{i + 1}</span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-bg">
                    <Music className="h-5 w-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{track.title}</p>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full gradient-bg"
                        style={{
                          width: `${(track.play_count / (topTracks[0]?.play_count || 1)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-medium">{track.play_count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
