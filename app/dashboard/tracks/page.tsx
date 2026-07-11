'use client';

import { useEffect, useState } from 'react';
import {
  Music,
  Trash2,
  Pencil,
  Loader2,
  Search,
  Plus,
  Play,
} from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/components/providers/auth-provider';
import { supabase } from '@/lib/supabase/client';
import { Track } from '@/lib/types';
import { toast } from 'sonner';

const genres = [
  'Pop', 'Hip-Hop', 'R&B', 'Rock', 'Electronic', 'Dance',
  'Jazz', 'Classical', 'Country', 'Reggae', 'Latin', 'Afrobeat',
  'Indie', 'Alternative', 'Metal', 'Folk', 'Ambient', 'Lo-Fi',
];

const statusColors: Record<string, string> = {
  live: 'bg-success/10 text-success border-success/20',
  pending_review: 'bg-warning/10 text-warning border-warning/20',
  draft: 'bg-muted text-muted-foreground',
  approved: 'bg-primary/10 text-primary border-primary/20',
  rejected: 'bg-destructive/10 text-destructive border-destructive/20',
};

export default function TracksPage() {
  const { user } = useAuth();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [editTrack, setEditTrack] = useState<Track | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editGenre, setEditGenre] = useState('');
  const [editLyrics, setEditLyrics] = useState('');
  const [editExplicit, setEditExplicit] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTrack, setDeleteTrack] = useState<Track | null>(null);

  const loadTracks = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('tracks')
      .select('*')
      .eq('artist_id', user.id)
      .order('created_at', { ascending: false });
    setTracks(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    loadTracks();
  }, [user]);

  const filteredTracks = tracks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openEdit = (track: Track) => {
    setEditTrack(track);
    setEditTitle(track.title);
    setEditGenre(track.genre ?? '');
    setEditLyrics(track.lyrics ?? '');
    setEditExplicit(track.explicit);
  };

  const handleSave = async () => {
    if (!editTrack) return;
    setSaving(true);
    const { error } = await supabase
      .from('tracks')
      .update({
        title: editTitle,
        genre: editGenre || null,
        lyrics: editLyrics || null,
        explicit: editExplicit,
      })
      .eq('id', editTrack.id);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Track updated');
      setEditTrack(null);
      loadTracks();
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!deleteTrack) return;
    const { error } = await supabase.from('tracks').delete().eq('id', deleteTrack.id);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Track deleted');
      setDeleteTrack(null);
      loadTracks();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold lg:text-3xl">Track Management</h1>
          <p className="text-muted-foreground">
            Edit, manage, and organize your tracks.
          </p>
        </div>
        <Button asChild className="gradient-bg glow">
          <Link href="/dashboard/upload">
            <Plus className="mr-2 h-4 w-4" />
            Upload Track
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tracks..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="live">Live</SelectItem>
            <SelectItem value="pending_review">Pending Review</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tracks Table */}
      <Card className="border-border/40">
        <CardContent className="p-0">
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredTracks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Music className="h-12 w-12 text-muted-foreground/50" />
              <p className="mt-4 text-sm text-muted-foreground">
                {tracks.length === 0
                  ? 'No tracks yet. Upload your first track to get started.'
                  : 'No tracks match your filters.'}
              </p>
              {tracks.length === 0 && (
                <Button asChild className="mt-4 gradient-bg">
                  <Link href="/dashboard/upload">Upload Track</Link>
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Track</TableHead>
                  <TableHead>Genre</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Plays</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTracks.map((track) => (
                  <TableRow key={track.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-bg">
                          <Music className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{track.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {track.explicit && 'Explicit · '}
                            {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {track.genre ?? '—'}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`capitalize ${statusColors[track.status]}`}
                      >
                        {track.status.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-sm">
                      {track.play_count.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openEdit(track)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => setDeleteTrack(track)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editTrack} onOpenChange={(o) => !o && setEditTrack(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Track</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="editTitle">Title</Label>
              <Input
                id="editTitle"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="editGenre">Genre</Label>
              <Select value={editGenre} onValueChange={setEditGenre}>
                <SelectTrigger>
                  <SelectValue placeholder="Select genre" />
                </SelectTrigger>
                <SelectContent>
                  {genres.map((g) => (
                    <SelectItem key={g} value={g}>
                      {g}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="editExplicit">Explicit</Label>
              <Select
                value={editExplicit ? 'yes' : 'no'}
                onValueChange={(v) => setEditExplicit(v === 'yes')}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no">No</SelectItem>
                  <SelectItem value="yes">Yes</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="editLyrics">Lyrics</Label>
              <Textarea
                id="editLyrics"
                rows={4}
                value={editLyrics}
                onChange={(e) => setEditLyrics(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditTrack(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving} className="gradient-bg">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save Changes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={!!deleteTrack} onOpenChange={(o) => !o && setDeleteTrack(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Track</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete &ldquo;{deleteTrack?.title}&rdquo;? This action
            cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTrack(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete Track
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
