'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/client'; // <-- CORRECTED IMPORT
import { Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter } from '@/components/ui/sidebar';
import { LayoutDashboard, Package, Wallet, UserCircle, LifeBuoy, LogOut, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const menuItems = [
  { href: '/vendor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/vendor/listings', label: 'My Listings', icon: Package },
  { href: '/vendor/earnings', label: 'Earnings', icon: Wallet },
  { href: '/vendor/profile', label: 'Business Profile', icon: UserCircle },
];

export function VendorSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.clear();
      toast({ title: 'Logged Out' });
      router.push('/sign-in');
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to log out.', variant: 'destructive' });
    }
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/vendor/dashboard" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Neighbit Logo" width={32} height={32} />
            <h1 className="text-xl font-bold text-sidebar-foreground">Neighbit</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
             <Link href="/vendor/listings/new">
                <SidebarMenuButton variant="outline" className="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90">
                    <PlusCircle />
                    <span>Add New Listing</span>
                </SidebarMenuButton>
             </Link>
          </SidebarMenuItem>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Support">
                    <LifeBuoy />
                    <span>Support</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Logout" onClick={handleLogout}>
                    <LogOut />
                    <span>Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
