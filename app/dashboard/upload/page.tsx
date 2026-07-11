'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Upload,
  Music,
  Image as ImageIcon,
  Loader2,
  FileAudio,
  X,
  CheckCircle2,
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

export default function UploadPage() {
  const router = useRouter();
  const { user } = useAuth();
  const audioInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [explicit, setExplicit] = useState(false);
  const [lyrics, setLyrics] = useState('');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [audioPreview, setAudioPreview] = useState('');
  const [coverPreview, setCoverPreview] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/wave'];
    if (!validTypes.includes(file.type) && !file.name.match(/\.(mp3|wav)$/i)) {
      toast.error('Please upload an MP3 or WAV file');
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      toast.error('Audio file must be under 100MB');
      return;
    }

    setAudioFile(file);
    setAudioPreview(URL.createObjectURL(file));
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Cover art must be under 10MB');
      return;
    }

    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!audioFile) {
      toast.error('Please select an audio file');
      return;
    }
    if (!title) {
      toast.error('Please enter a track title');
      return;
    }

    setUploading(true);

    try {
      const fileExt = audioFile.name.split('.').pop();
      const audioPath = `${user.id}/${Date.now()}.${fileExt}`;

      const { error: audioError } = await supabase.storage
        .from('tracks')
        .upload(audioPath, audioFile);

      if (audioError) throw audioError;

      const { data: audioUrlData } = supabase.storage
        .from('tracks')
        .getPublicUrl(audioPath);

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

      const audio = new Audio(audioPreview);
      audio.addEventListener('loadedmetadata', async () => {
        const duration = Math.round(audio.duration);

        const { error: trackError } = await supabase.from('tracks').insert({
          artist_id: user.id,
          title,
          genre: genre || null,
          explicit,
          lyrics: lyrics || null,
          audio_file_url: audioUrlData.publicUrl,
          duration,
          status: 'pending_review',
        });

        if (trackError) throw trackError;
      });

      toast.success('Track uploaded successfully! It will be reviewed shortly.');
      router.push('/dashboard/tracks');
    } catch (err: any) {
      toast.error(err.message ?? 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold lg:text-3xl">Upload Music</h1>
        <p className="text-muted-foreground">
          Upload a single track with audio file and optional cover art.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Audio Upload */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Audio File</CardTitle>
            <CardDescription>MP3 or WAV format, up to 100MB</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              onClick={() => audioInputRef.current?.click()}
              className={cn(
                'flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-colors cursor-pointer',
                audioFile
                  ? 'border-primary/40 bg-primary/5'
                  : 'border-border hover:border-primary/40 hover:bg-muted/30'
              )}
            >
              {audioFile ? (
                <div className="flex w-full items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg gradient-bg">
                    <FileAudio className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{audioFile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(audioFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAudioFile(null);
                      setAudioPreview('');
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <>
                  <Upload className="h-10 w-10 text-muted-foreground/50" />
                  <p className="mt-3 text-sm font-medium">
                    Click to select an audio file
                  </p>
                  <p className="text-xs text-muted-foreground">
                    MP3 or WAV, up to 100MB
                  </p>
                </>
              )}
            </div>
            <input
              ref={audioInputRef}
              type="file"
              accept="audio/mpeg,audio/mp3,audio/wav,audio/x-wav,.mp3,.wav"
              onChange={handleAudioChange}
              className="hidden"
            />
          </CardContent>
        </Card>

        {/* Track Details */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Track Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Track Title *</Label>
              <Input
                id="title"
                placeholder="Enter track title"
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
                <Label htmlFor="explicit">Explicit Content</Label>
                <Select
                  value={explicit ? 'yes' : 'no'}
                  onValueChange={(v) => setExplicit(v === 'yes')}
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
            </div>

            <div className="space-y-2">
              <Label htmlFor="lyrics">Lyrics (optional)</Label>
              <Textarea
                id="lyrics"
                placeholder="Enter lyrics..."
                rows={5}
                value={lyrics}
                onChange={(e) => setLyrics(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Cover Art */}
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Cover Art (optional)</CardTitle>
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
                  <img
                    src={coverPreview}
                    alt="Cover preview"
                    className="h-16 w-16 rounded-lg object-cover"
                  />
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
                  <p className="mt-3 text-sm font-medium">
                    Click to select cover art
                  </p>
                  <p className="text-xs text-muted-foreground">
                    JPG or PNG, up to 10MB
                  </p>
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

        {/* Submit */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            Your track will be submitted for review
          </div>
          <Button
            type="submit"
            className="gradient-bg glow"
            disabled={uploading || !audioFile || !title}
          >
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload Track
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
