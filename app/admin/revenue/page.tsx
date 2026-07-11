'use client';

import { useEffect, useState } from 'react';
import { DollarSign, Loader2, TrendingUp } from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

export default function AdminRevenuePage() {
  const [revenue, setRevenue] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('revenue')
        .select('*, profiles(artist_name)')
        .order('created_at', { ascending: false })
        .limit(100);
      setRevenue(data ?? []);
      setLoading(false);
    })();
  }, []);

  const total = revenue.reduce((s, r) => s + Number(r.amount), 0);
  const thisMonth = revenue.filter((r) => r.period === '2025-07').reduce((s, r) => s + Number(r.amount), 0);

  const monthlyData = revenue.reduce((acc: Record<string, number>, r) => {
    acc[r.period] = (acc[r.period] ?? 0) + Number(r.amount);
    return acc;
  }, {});
  const chartData = Object.entries(monthlyData)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-12)
    .map(([period, amount]) => ({ period, amount: Number((amount as number).toFixed(2)) }));

  const platformData = revenue.reduce((acc: Record<string, number>, r) => {
    acc[r.platform] = (acc[r.platform] ?? 0) + Number(r.amount);
    return acc;
  }, {});
  const platformChart = Object.entries(platformData).map(([platform, amount]) => ({
    platform: platform.replace('_', ' '),
    amount: Number((amount as number).toFixed(2)),
  }));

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
        <h1 className="text-2xl font-bold lg:text-3xl">Platform Revenue</h1>
        <p className="text-muted-foreground">Revenue across all artists and platforms.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard icon={DollarSign} label="Total Revenue" value={`$${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} />
        <StatCard icon={TrendingUp} label="This Month" value={`$${thisMonth.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} />
        <StatCard icon={DollarSign} label="Transactions" value={revenue.length} />
      </div>

      <Card className="border-border/40">
        <CardHeader>
          <CardTitle className="text-lg">Revenue Trend</CardTitle>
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
                  <linearGradient id="adminRev2" x1="0" y1="0" x2="0" y2="1">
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
                <Area type="monotone" dataKey="amount" stroke="hsl(var(--primary))" fill="url(#adminRev2)" strokeWidth={2} />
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
          {platformChart.length === 0 ? (
            <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
              No platform data yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={platformChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="platform" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="amount" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card className="border-border/40">
        <CardHeader>
          <CardTitle className="text-lg">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {revenue.length === 0 ? (
            <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
              No transactions yet
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Artist</TableHead>
                  <TableHead>Platform</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {revenue.slice(0, 10).map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="text-sm font-medium">
                      {r.profiles?.artist_name ?? 'Unknown'}
                    </TableCell>
                    <TableCell className="text-sm capitalize">{r.platform.replace('_', ' ')}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{r.period}</TableCell>
                    <TableCell className="text-right font-medium">
                      ${Number(r.amount).toFixed(2)}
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
