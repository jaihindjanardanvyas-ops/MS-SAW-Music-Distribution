'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Upload,
  Disc3,
  Music,
  Library,
  DollarSign,
  FileBarChart,
  BarChart3,
  Settings,
  LogOut,
  Music2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/providers/auth-provider';
import { cn } from '@/lib/utils';

const artistNav = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/upload', label: 'Upload Music', icon: Upload },
  { href: '/dashboard/releases', label: 'Releases', icon: Disc3 },
  { href: '/dashboard/tracks', label: 'Track Management', icon: Music },
  { href: '/dashboard/catalog', label: 'Music Catalog', icon: Library },
  { href: '/dashboard/revenue', label: 'Revenue', icon: DollarSign },
  { href: '/dashboard/royalties', label: 'Royalty Reports', icon: FileBarChart },
  { href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

const adminNav = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/artists', label: 'Artists', icon: Music2 },
  { href: '/admin/tracks', label: 'Tracks', icon: Music },
  { href: '/admin/revenue', label: 'Revenue', icon: DollarSign },
  { href: '/admin/messages', label: 'Messages', icon: FileBarChart },
];

export function DashboardSidebar({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();
  const nav = isAdmin ? adminNav : artistNav;

  return (
    <aside className="sticky top-0 hidden h-screen w-64 flex-col border-r border-border/40 bg-card/30 lg:flex">
      <div className="flex h-16 items-center gap-2 border-b border-border/40 px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-bg">
            <Music2 className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold">
            MS SAW <span className="gradient-text">Music</span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'gradient-bg text-white glow'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border/40 p-3">
        <div className="mb-2 flex items-center gap-3 rounded-lg px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full gradient-bg text-xs font-bold text-white">
            {profile?.artist_name?.[0]?.toUpperCase() ??
              profile?.full_name?.[0]?.toUpperCase() ??
              'A'}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {profile?.artist_name ?? profile?.full_name ?? 'Artist'}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {isAdmin ? 'Administrator' : 'Artist'}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground"
          onClick={signOut}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
