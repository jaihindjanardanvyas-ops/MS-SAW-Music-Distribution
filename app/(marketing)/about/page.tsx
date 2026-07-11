import { Music2, Globe, Users, DollarSign, Heart, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const values = [
  {
    icon: DollarSign,
    title: 'Artists First',
    description: 'We believe artists should keep 100% of what they earn. No commissions, no hidden fees.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Your music deserves to be heard everywhere. We distribute to 150+ platforms worldwide.',
  },
  {
    icon: Heart,
    title: 'Transparency',
    description: 'Clear reports, honest pricing, and full control over your music and your data.',
  },
  {
    icon: Target,
    title: 'Empowerment',
    description: 'We give independent artists the tools to compete with major labels on a level playing field.',
  },
];

const milestones = [
  { year: '2018', title: 'Founded', description: 'MS SAW Music Distribution was born to empower independent artists.' },
  { year: '2020', title: '100K Artists', description: 'Reached 100,000 registered artists across 50 countries.' },
  { year: '2022', title: '500M Streams', description: 'Our artists surpassed 500 million total streams on the platform.' },
  { year: '2024', title: '2.5M Artists', description: 'Now serving 2.5 million artists with $850M+ in royalties paid.' },
];

const team = [
  { name: 'Sarah Williams', role: 'CEO & Co-Founder', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { name: 'David Kumar', role: 'CTO & Co-Founder', avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { name: 'Elena Rodriguez', role: 'Head of Artist Relations', avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { name: 'James Park', role: 'Head of Engineering', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=300' },
];

export default function AboutPage() {
  return (
    <div className="space-y-16 py-16 lg:py-24">
      {/* Hero */}
      <section className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/5 text-primary">
            About Us
          </Badge>
          <h1 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">
            We&apos;re on a mission to{' '}
            <span className="gradient-text">empower every artist</span>
          </h1>
          <p className="mt-6 text-balance text-lg text-muted-foreground">
            MS SAW Music Distribution was founded with one simple belief: independent
            artists deserve the same tools, reach, and transparency as major labels.
            We&apos;ve built the platform to make that a reality.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {[
            { icon: Users, value: '2.5M+', label: 'Artists' },
            { icon: Globe, value: '180+', label: 'Countries' },
            { icon: DollarSign, value: '$850M+', label: 'Royalties Paid' },
            { icon: Music2, value: '12M+', label: 'Tracks Distributed' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl gradient-bg">
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <p className="text-3xl font-bold gradient-text">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            The principles that guide everything we do.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {values.map((value, i) => (
            <Card key={i} className="border-border/40 transition-all hover:border-primary/40 hover:glow">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-bg">
                  <value.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
            Our <span className="gradient-text">Journey</span>
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {milestones.map((m, i) => (
            <div key={i} className="relative">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl gradient-bg glow">
                <span className="text-sm font-bold text-white">{m.year}</span>
              </div>
              <h3 className="text-lg font-semibold">{m.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{m.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
            The <span className="gradient-text">Team</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            The people behind MS SAW Music Distribution.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Card key={i} className="overflow-hidden border-border/40 text-center">
              <CardContent className="p-6">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="mx-auto h-24 w-24 rounded-full object-cover"
                />
                <h3 className="mt-4 font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
