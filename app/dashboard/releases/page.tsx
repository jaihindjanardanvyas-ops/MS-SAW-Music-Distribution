'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Disc3,
  Upload,
  Image as ImageIcon,
  Loader2,
  X,
  Plus,
  Music,
  Calendar,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const genres = [
  'Pop', 'Hip-Hop', 'R&B', 'Rock', 'Electronic', 'Dance',
  'Jazz', 'Classical', 'Country', 'Reggae', 'Latin', 'Afrobeat',
  'Indie', 'Alternative', 'Metal', 'Folk', 'Ambient', 'Lo-Fi',
];

interface TrackEntry {
  id: string;
  title: string;
  audioFile: File | null;
  audioUrl: string;
}

export default function ReleasesPage() {
  const router = useRouter();
  const { user } = useAuth();
  const coverInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<'album' | 'ep' | 'single'>('album');
  const [genre, setGenre] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [description, setDescription] = useState('');
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState('');
  const [tracks, setTracks] = useState<TrackEntry[]>([
    { id: crypto.randomUUID(), title: '', audioFile: null, audioUrl: '' },
  ]);
  const [uploading, setUploading] = useState(false);

  const addTrack = () => {
    setTracks([
      ...tracks,
      { id: crypto.randomUUID(), title: '', audioFile: null, audioUrl: '' },
    ]);
  };

  const removeTrack = (id: string) => {
    setTracks(tracks.filter((t) => t.id !== id));
  };

  const updateTrack = (id: string, field: keyof TrackEntry, value: any) => {
    setTracks(tracks.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
  };

  const handleAudioChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.match(/\.(mp3|wav)$/i)) {
      toast.error('Please upload an MP3 or WAV file');
      return;
    }
    updateTrack(id, 'audioFile', file);
    updateTrack(id, 'audioUrl', URL.createObjectURL(file));
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!title) {
      toast.error('Please enter a release title');
      return;
    }
    const validTracks = tracks.filter((t) => t.title && t.audioFile);
    if (validTracks.length === 0) {
      toast.error('Add at least one track with title and audio file');
      return;
    }

    setUploading(true);

    try {
      let coverUrl: string | null = null;
      if (coverFile) {
        const coverExt = coverFile.name.split('.').pop();
        const coverPath = `${user.id}/covers/${Date.now()}.${coverExt}`;
        const { error: coverError } = await supabase.storage
          .from('covers')
          .upload(coverPath, coverFile);
        if (coverError) throw coverError;
        const { data: coverUrlData } = supabase.storage
          .from('covers')
          .getPublicUrl(coverPath);
        coverUrl = coverUrlData.publicUrl;
      }

      const { data: albumData, error: albumError } = await supabase
        .from('albums')
        .insert({
          artist_id: user.id,
          title,
          type,
          genre: genre || null,
          release_date: releaseDate || null,
          description: description || null,
          cover_art_url: coverUrl,
          status: 'pending_review',
        })
        .select()
        .single();

      if (albumError) throw albumError;

      for (const track of validTracks) {
        const fileExt = track.audioFile!.name.split('.').pop();
        const audioPath = `${user.id}/${Date.now()}-${track.title}.${fileExt}`;
        const { error: audioError } = await supabase.storage
          .from('tracks')
          .upload(audioPath, track.audioFile!);
        if (audioError) throw audioError;

        const { data: audioUrlData } = supabase.storage
          .from('tracks')
          .getPublicUrl(audioPath);

        const { error: trackError } = await supabase.from('tracks').insert({
          artist_id: user.id,
          album_id: albumData.id,
          title: track.title,
          audio_file_url: audioUrlData.publicUrl,
          genre: genre || null,
          status: 'pending_review',
        });

        if (trackError) throw trackError;
      }

      toast.success(`${type === 'single' ? 'Single' : type === 'ep' ? 'EP' : 'Album'} submitted for review!`);
      router.push('/dashboard');
    } catch (err: any) {
      toast.error(err.message ?? 'Submission failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold lg:text-3xl">Create Release</h1>
        <p className="text-muted-foreground">
          Submit an album, EP, or single with multiple tracks.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Release Type */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Release Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3">
              {(['album', 'ep', 'single'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setType(t);
                    if (t === 'single' && tracks.length > 1) {
                      setTracks([tracks[0]]);
                    }
                  }}
                  className={cn(
                    'flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors',
                    type === t
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/40'
                  )}
                >
                  <Disc3 className="h-6 w-6" />
                  <span className="text-sm font-medium capitalize">{t}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Release Details */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Release Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Release Title *</Label>
              <Input
                id="title"
                placeholder="Enter release title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="genre">Genre</Label>
                <Select value={genre} onValueChange={setGenre}>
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
                <Label htmlFor="releaseDate">Release Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="releaseDate"
                    type="date"
                    className="pl-9"
                    value={releaseDate}
                    onChange={(e) => setReleaseDate(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                id="description"
                placeholder="Describe your release..."
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Cover Art */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Cover Art</CardTitle>
            <CardDescription>JPG or PNG, up to 10MB, recommended 3000x3000px</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              onClick={() => coverInputRef.current?.click()}
              className={cn(
                'flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-colors cursor-pointer',
                coverFile
                  ? 'border-primary/40 bg-primary/5'
                  : 'border-border hover:border-primary/40 hover:bg-muted/30'
              )}
            >
              {coverFile ? (
                <div className="flex w-full items-center gap-4">
                  <img src={coverPreview} alt="Cover" className="h-16 w-16 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{coverFile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(coverFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCoverFile(null);
                      setCoverPreview('');
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <>
                  <ImageIcon className="h-10 w-10 text-muted-foreground/50" />
                  <p className="mt-3 text-sm font-medium">Click to select cover art</p>
                </>
              )}
            </div>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/jpeg,image/png,image/jpg"
              onChange={handleCoverChange}
              className="hidden"
            />
          </CardContent>
        </Card>

        {/* Track List */}
        <Card className="border-border/40">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Track List</CardTitle>
              <CardDescription>Add tracks to your release</CardDescription>
            </div>
            {type !== 'single' && (
              <Button type="button" variant="outline" size="sm" onClick={addTrack}>
                <Plus className="mr-1 h-4 w-4" />
                Add Track
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {tracks.map((track, index) => (
              <div key={track.id} className="rounded-lg border border-border/40 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <Badge variant="outline">Track {index + 1}</Badge>
                  {tracks.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => removeTrack(track.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="space-y-3">
                  <Input
                    placeholder="Track title"
                    value={track.title}
                    onChange={(e) => updateTrack(track.id, 'title', e.target.value)}
                  />
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border p-3 text-sm text-muted-foreground transition-colors hover:border-primary/40">
                    {track.audioFile ? (
                      <span className="flex items-center gap-2 text-foreground">
                        <Music className="h-4 w-4 text-primary" />
                        {track.audioFile.name}
                      </span>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" />
                        Select audio file (MP3/WAV)
                      </>
                    )}
                    <input
                      type="file"
                      accept="audio/mpeg,audio/mp3,audio/wav,.mp3,.wav"
                      className="hidden"
                      onChange={(e) => handleAudioChange(track.id, e)}
                    />
                  </label>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" className="gradient-bg glow" disabled={uploading}>
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Disc3 className="mr-2 h-4 w-4" />
                Submit Release
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
