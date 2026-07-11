'use client';

import { useEffect, useState } from 'react';
import {
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  Download,
  Wallet,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { StatCard } from '@/components/shared/stat-card';
import { useAuth } from '@/components/providers/auth-provider';
import { supabase } from '@/lib/supabase/client';
import { Royalty } from '@/lib/types';

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  pending: { icon: Clock, color: 'bg-warning/10 text-warning border-warning/20', label: 'Pending' },
  processing: { icon: Loader2, color: 'bg-primary/10 text-primary border-primary/20', label: 'Processing' },
  paid: { icon: CheckCircle2, color: 'bg-success/10 text-success border-success/20', label: 'Paid' },
  failed: { icon: XCircle, color: 'bg-destructive/10 text-destructive border-destructive/20', label: 'Failed' },
};

export default function RoyaltiesPage() {
  const { user } = useAuth();
  const [royalties, setRoyalties] = useState<Royalty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase
        .from('royalties')
        .select('*')
        .eq('artist_id', user.id)
        .order('created_at', { ascending: false });
      setRoyalties(data ?? []);
      setLoading(false);
    })();
  }, [user]);

  const totalPaid = royalties.filter((r) => r.status === 'paid').reduce((s, r) => s + Number(r.amount), 0);
  const totalPending = royalties.filter((r) => r.status === 'pending' || r.status === 'processing').reduce((s, r) => s + Number(r.amount), 0);
  const totalAll = royalties.reduce((s, r) => s + Number(r.amount), 0);
  const nextPayout = royalties.find((r) => r.status === 'pending' || r.status === 'processing');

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
          <h1 className="text-2xl font-bold lg:text-3xl">Royalty Reports</h1>
          <p className="text-muted-foreground">
            Track your royalty payouts and payment history.
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Statement
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Wallet} label="Total Earned" value={`$${totalAll.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} />
        <StatCard icon={CheckCircle2} label="Total Paid" value={`$${totalPaid.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} />
        <StatCard icon={Clock} label="Pending Payout" value={`$${totalPending.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} />
        <StatCard icon={DollarSign} label="Next Payout" value={nextPayout ? `$${Number(nextPayout.amount).toFixed(2)}` : '—'} />
      </div>

      {/* Next Payout Banner */}
      {nextPayout && (
        <Card className="gradient-border border-border/40">
          <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-bg glow">
                <Wallet className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Next Payout · Period {nextPayout.period}</p>
                <p className="text-2xl font-bold">${Number(nextPayout.amount).toFixed(2)}</p>
              </div>
            </div>
            <Badge variant="outline" className={`capitalize ${statusConfig[nextPayout.status].color}`}>
              {statusConfig[nextPayout.status].label}
            </Badge>
          </CardContent>
        </Card>
      )}

      {/* Royalty History */}
      <Card className="border-border/40">
        <CardHeader>
          <CardTitle className="text-lg">Payment History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {royalties.length === 0 ? (
            <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
              No royalty payments yet. Your earnings will appear here once processed.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Period</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {royalties.map((royalty) => {
                  const config = statusConfig[royalty.status];
                  return (
                    <TableRow key={royalty.id}>
                      <TableCell className="font-medium">{royalty.period}</TableCell>
                      <TableCell className="font-medium">
                        ${Number(royalty.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground capitalize">
                        {royalty.method?.replace('_', ' ') ?? '—'}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`capitalize ${config.color}`}>
                          <config.icon className="mr-1 h-3 w-3" />
                          {config.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(royalty.created_at).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
