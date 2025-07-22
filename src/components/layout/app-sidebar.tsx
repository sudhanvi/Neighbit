'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/client'; // <-- CORRECTED IMPORT
import { Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { LayoutDashboard, Wrench, ShoppingCart, Megaphone, LifeBuoy, LogOut, ChevronDown, UserCircle, Users, Building, Landmark, Vote, CalendarDays, BookUser } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { useToast } from '@/hooks/use-toast';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/complaints', label: 'Complaints', icon: Wrench },
  { href: '/notices', label: 'Notices', icon: Megaphone },
  { href: '/directory', label: 'Directory', icon: BookUser },
  { href: '/finances', label: 'Society Finances', icon: Landmark },
  { href: '/facilities', label: 'Book Facilities', icon: CalendarDays },
  { href: '/visitors', label: 'Visitor Log', icon: Users },
  { href: '/property-listings', label: 'Property', icon: Building },
  { href: '/society-admin', label: 'Society Admin', icon: Vote },
];

const marketplaceSubItems = [
    { href: '/marketplace', label: 'Browse All' },
    { href: '/marketplace/register', label: 'Become a Vendor' },
    { href: '/marketplace/plans', label: 'Subscription Plans' }
]

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.clear();
      toast({ title: 'Logged Out', description: 'You have been successfully logged out.' });
      router.push('/sign-in');
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to log out. Please try again.', variant: 'destructive' });
    }
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Neighbit Logo" width={32} height={32} />
            <h1 className="text-xl font-bold text-sidebar-foreground">Neighbit</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton isActive={pathname === item.href} tooltip={item.label}>
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
            <Collapsible asChild>
                 <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                        <SidebarMenuButton className="justify-between" isActive={pathname.startsWith('/marketplace')}>
                            <div className='flex items-center gap-2'>
                                <ShoppingCart/>
                                <span>Marketplace</span>
                            </div>
                            <ChevronDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent asChild>
                        <SidebarMenuSub>
                            {marketplaceSubItems.map(item => (
                                <SidebarMenuSubItem key={item.href}>
                                    <SidebarMenuSubButton asChild isActive={pathname === item.href}>
                                        <Link href={item.href}>{item.label}</Link>
                                    </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                            ))}
                        </SidebarMenuSub>
                    </CollapsibleContent>
                </SidebarMenuItem>
            </Collapsible>
             <SidebarMenuItem>
              <Link href="/profile">
                <SidebarMenuButton isActive={pathname === '/profile'} tooltip="Profile">
                  <UserCircle />
                  <span>My Profile</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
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
