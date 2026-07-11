import Link from 'next/link';
import {
  ArrowRight,
  Globe,
  DollarSign,
  BarChart3,
  Shield,
  Zap,
  Music2,
  Disc3,
  Headphones,
  TrendingUp,
  Users,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const platforms = [
  'Spotify', 'Apple Music', 'YouTube Music', 'Amazon Music',
  'Tidal', 'Deezer', 'TikTok', 'Instagram',
  'Pandora', 'SoundCloud', 'Anghami', 'Audiomack',
];

const features = [
  {
    icon: Globe,
    title: '150+ Streaming Platforms',
    description:
      'Distribute your music to every major streaming service worldwide, from Spotify to Apple Music and beyond.',
  },
  {
    icon: DollarSign,
    title: 'Keep 100% of Royalties',
    description:
      'No hidden fees, no commission. You keep every cent you earn from your music streams and downloads.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description:
      'Track streams, revenue, listener demographics, and trends with real-time dashboards and reports.',
  },
  {
    icon: Shield,
    title: 'Content Protection',
    description:
      'Your music is protected with Content ID and copyright management across all major platforms.',
  },
  {
    icon: Zap,
    title: 'Fast Distribution',
    description:
      'Get your music live on streaming platforms in as little as 48 hours after submission.',
  },
  {
    icon: Disc3,
    title: 'Album & Single Releases',
    description:
      'Upload singles, EPs, and full albums with custom cover art, metadata, and release scheduling.',
  },
];

const stats = [
  { value: '150+', label: 'Streaming Platforms' },
  { value: '2.5M+', label: 'Artists Worldwide' },
  { value: '$850M+', label: 'Royalties Paid' },
  { value: '180+', label: 'Countries Reached' },
];

const testimonials = [
  {
    name: 'Luna Rivera',
    role: 'Independent Artist',
    avatar: 'https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg?auto=compress&cs=tinysrgb&w=150',
    quote:
      'MS SAW Music changed my career. I went from 1K to 500K monthly streams in just 6 months. The analytics dashboard helps me understand exactly where my listeners are.',
    rating: 5,
  },
  {
    name: 'Marcus Chen',
    role: 'Hip-Hop Producer',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    quote:
      'Keeping 100% of my royalties has been a game-changer. Other distributors took 15-30%, but MS SAW lets me keep what I earn.',
    rating: 5,
  },
  {
    name: 'Aisha Patel',
    role: 'Singer-Songwriter',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    quote:
      'The upload process is seamless, and my music was live on Spotify in 2 days. The royalty reports are crystal clear and payments are always on time.',
    rating: 5,
  },
];

const steps = [
  {
    icon: Users,
    title: 'Create Your Account',
    description: 'Sign up for free and set up your artist profile in minutes.',
  },
  {
    icon: Music2,
    title: 'Upload Your Music',
    description: 'Add your tracks, cover art, and metadata. Choose your platforms.',
  },
  {
    icon: TrendingUp,
    title: 'Go Live & Earn',
    description: 'Your music goes live in 48 hours. Track earnings in real-time.',
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px] animate-pulse-glow" />
          <div className="absolute right-1/4 top-40 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[120px] animate-pulse-glow" />
        </div>

        <div className="container mx-auto px-4 pt-20 pb-16 lg:pt-32 lg:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-6 border-primary/30 bg-primary/5 text-primary">
              <Zap className="mr-1.5 h-3 w-3" />
              Trusted by 2.5M+ artists worldwide
            </Badge>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
              Distribute Your Music to the{' '}
              <span className="gradient-text">World</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground lg:text-xl">
              Upload your tracks, reach 150+ streaming platforms, and keep 100%
              of your royalties. The professional way to get your music heard.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="gradient-bg glow text-base">
                <Link href="/register">
                  Start Distributing Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                No upfront fees
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                48-hour distribution
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Cancel anytime
              </span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="gradient-border rounded-2xl p-2 glow">
              <div className="rounded-xl bg-card p-6 lg:p-10">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { icon: Headphones, label: 'Total Streams', value: '12.4M', trend: '+18%' },
                    { icon: DollarSign, label: 'Monthly Revenue', value: '$8,420', trend: '+24%' },
                    { icon: Users, label: 'Monthly Listeners', value: '486K', trend: '+12%' },
                  ].map((stat, i) => (
                    <div key={i} className="rounded-xl border border-border/40 p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-bg">
                          <stat.icon className="h-5 w-5 text-white" />
                        </div>
                        <Badge className="bg-success/10 text-success border-success/20">{stat.trend}</Badge>
                      </div>
                      <p className="mt-4 text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex h-32 items-end gap-2 rounded-xl border border-border/40 p-5">
                  {[40, 55, 45, 70, 60, 85, 75, 90, 80, 95, 88, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t gradient-bg transition-all hover:opacity-80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Marquee */}
        <div className="border-y border-border/40 bg-card/30 py-8">
          <div className="container mx-auto px-4">
            <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
              Available on every major streaming platform
            </p>
            <div className="relative overflow-hidden">
              <div className="flex animate-marquee gap-8 whitespace-nowrap">
                {[...platforms, ...platforms].map((p, i) => (
                  <span
                    key={i}
                    className="text-lg font-semibold text-muted-foreground/60"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-bold gradient-text lg:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground lg:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-4 border-accent/30 bg-accent/5 text-accent">
              Features
            </Badge>
            <h2 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
              Everything you need to{' '}
              <span className="gradient-text">distribute and grow</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Professional tools built for independent artists and labels.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <Card
                key={i}
                className="group relative overflow-hidden border-border/40 transition-all hover:border-primary/40 hover:glow"
              >
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-bg transition-transform group-hover:scale-110">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/5 text-primary">
              How It Works
            </Badge>
            <h2 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
              Start in <span className="gradient-text">3 simple steps</span>
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={i} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl gradient-bg glow">
                  <step.icon className="h-8 w-8 text-white" />
                </div>
                <div className="mx-auto mt-4 flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary text-sm font-bold text-primary">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-4 border-accent/30 bg-accent/5 text-accent">
              Testimonials
            </Badge>
            <h2 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
              Loved by <span className="gradient-text">artists worldwide</span>
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Card key={i} className="border-border/40">
                <CardContent className="p-6">
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="gradient-border rounded-3xl glow">
            <div className="rounded-3xl bg-card p-8 text-center lg:p-16">
              <h2 className="text-balance text-3xl font-bold tracking-tight lg:text-5xl">
                Ready to share your music with the{' '}
                <span className="gradient-text">world?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Join millions of artists who trust MS SAW Music Distribution.
                No upfront fees, no hidden costs. Just your music, everywhere.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="gradient-bg glow text-base">
                  <Link href="/register">
                    Create Free Account
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-base">
                  <Link href="/contact">Talk to Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
