'use client';
import React from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppHeader } from '@/components/layout/app-header';
import { VendorSidebar } from '@/components/layout/vendor-sidebar';
import { VendorProvider } from '@/context/VendorContext';

export default function VendorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <VendorProvider>
        <SidebarProvider>
        <VendorSidebar />
        <SidebarInset className="bg-background">
            <AppHeader />
            <main className="flex-1 p-4 sm:p-6">{children}</main>
        </SidebarInset>
        </SidebarProvider>
    </VendorProvider>
  );
}
