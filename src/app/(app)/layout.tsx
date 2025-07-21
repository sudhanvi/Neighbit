'use client';
import React, { useEffect, useState } from 'react';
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
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Wait until firebase auth is no longer loading
    if (!loading) {
      // If there's no user, redirect to sign-in page
      if (!user) {
        router.push('/sign-in');
        return;
      }

      // In a real app, role and profile status would come from a database.
      // We simulate it with localStorage for the prototype.
      const role = localStorage.getItem('userRole');
      const isProfileComplete = localStorage.getItem('profileComplete') === 'true';
      
      // If the user is a vendor, send them to the vendor dashboard
      if (role === 'vendor') {
        // This check prevents a redirect loop if they are already in the vendor section
        if (!pathname.startsWith('/vendor')) {
            router.push('/vendor/dashboard');
        } else {
            setIsReady(true);
        }
        return;
      }
      
      // If the user is a resident with an incomplete profile AND they are not already on the create-profile page
      if (!isProfileComplete && pathname !== '/create-profile') {
        router.push('/create-profile');
        return;
      }

      // If all checks pass, the user can see the page
      setIsReady(true);
    }
  }, [user, loading, router, pathname]);

  // Show a loading screen until all authentication and profile checks are complete
  if (!isReady) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  
  // Render the appropriate layout for the user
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
