'use client';

import { useEffect, useState } from 'react';
import { Music, Loader2, Search, CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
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
import { supabase } from '@/lib/supabase/client';
import { Track } from '@/lib/types';
import { toast } from 'sonner';

const statusColors: Record<string, string> = {
  live: 'bg-success/10 text-success border-success/20',
  pending_review: 'bg-warning/10 text-warning border-warning/20',
  draft: 'bg-muted text-muted-foreground',
  approved: 'bg-primary/10 text-primary border-primary/20',
  rejected: 'bg-destructive/10 text-destructive border-destructive/20',
};

export default function AdminTracksPage() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadTracks = async () => {
    const { data } = await supabase
      .from('tracks')
      .select('*')
      .order('created_at', { ascending: false });
    setTracks(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    loadTracks();
  }, []);

  const updateStatus = async (track: Track, status: Track['status']) => {
    const { error } = await supabase.from('tracks').update({ status }).eq('id', track.id);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success(`Track ${status === 'approved' ? 'approved' : status === 'rejected' ? 'rejected' : 'updated'}`);
      loadTracks();
    }
  };

  const filtered = tracks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold lg:text-3xl">Track Management</h1>
        <p className="text-muted-foreground">Review and approve submitted tracks.</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search tracks..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Card className="border-border/40">
        <CardContent className="p-0">
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
              No tracks found
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Track</TableHead>
                  <TableHead>Genre</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((track) => (
                  <TableRow key={track.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-bg">
                          <Music className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-sm font-medium">{track.title}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{track.genre ?? '—'}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`capitalize ${statusColors[track.status]}`}>
                        {track.status.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {track.status === 'pending_review' && (
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-success/30 text-success hover:text-success"
                            onClick={() => updateStatus(track, 'approved')}
                          >
                            <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-destructive/30 text-destructive hover:text-destructive"
                            onClick={() => updateStatus(track, 'rejected')}
                          >
                            <XCircle className="mr-1 h-3.5 w-3.5" />
                            Reject
                          </Button>
                        </div>
                      )}
                      {track.status === 'approved' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateStatus(track, 'live')}
                        >
                          Set Live
                        </Button>
                      )}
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
