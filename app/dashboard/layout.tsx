'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { DashboardSidebar } from '@/components/shared/dashboard-sidebar';
import { MobileNav } from '@/components/shared/mobile-nav';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { useAuth } from '@/components/providers/auth-provider';
import { Loader2 } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
    if (!loading && user && profile?.is_admin) {
      router.replace('/admin');
    }
  }, [loading, user, profile, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="lg:pl-64">
        <div className="hidden items-center justify-end gap-2 border-b border-border/40 px-6 py-3 lg:flex">
          <ThemeToggle />
        </div>
        <MobileNav />
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
