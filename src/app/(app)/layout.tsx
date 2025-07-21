'use client';
import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { AppHeader } from '@/components/layout/app-header';
import { useAuth } from '@/context/AuthContext';
import { Loader2 } from 'lucide-react';

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, loading, isProfileComplete, profile } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/sign-in');
        return;
      }
      
      if (profile?.role === 'vendor') {
        if (!pathname.startsWith('/vendor')) {
            router.push('/vendor/dashboard');
        }
        return;
      }

      if (profile?.role === 'security') {
         if (!pathname.startsWith('/security')) {
            router.push('/security/dashboard');
         }
         return;
      }
      
      if (!isProfileComplete && pathname !== '/create-profile') {
        router.push('/create-profile');
      }
    }
  }, [user, profile, loading, isProfileComplete, router, pathname]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (user) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset className="bg-background">
                <AppHeader />
                <main className="flex-1 p-4 sm:p-6">{children}</main>
            </SidebarInset>
        </SidebarProvider>
    );
  }

  return null;
}
