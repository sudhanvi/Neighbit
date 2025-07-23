'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/client';
import { Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { LayoutDashboard, Wrench, ShoppingCart, Megaphone, LifeBuoy, LogOut, ChevronDown, UserCircle, Users, Building, Landmark, Vote, CalendarDays, BookUser, CreditCard } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { useToast } from '@/hooks/use-toast';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/complaints', label: 'Complaints', icon: Wrench },
  { href: '/notices', label: 'Notices', icon: Megaphone },
  { href: '/directory', label: 'Directory', icon: BookUser },
  { href: '/finances', label: 'Society Finances', icon: Landmark },
  { href: '/bills', label: 'Pay Bills', icon: CreditCard },
  { href: '/facilities', label: 'Book Facilities', icon: CalendarDays },
  { href: '/visitors', label: 'Visitor Log', icon: Users },
  { href: '/property-listings', label: 'Property', icon: Building },
  { href: '/society-admin', label: 'Society Admin', icon: Vote },
];

const marketplaceSubItems = [ /* ... */ ];

export function AppSidebar() {
    // ... rest of the component is the same
    const pathname = usePathname();
    const router = useRouter();
    const { toast } = useToast();
    const handleLogout = async () => { try { await signOut(auth); localStorage.clear(); toast({ title: 'Logged Out' }); router.push('/'); } catch (error) { toast({ title: 'Error', variant: 'destructive' }); }};
    return (
        <Sidebar>
            <SidebarHeader><Link href="/dashboard" className="flex items-center gap-2"><Image src="/logo.png" alt="Neighbit Logo" width={32} height={32} /><h1 className="text-xl font-bold">Neighbit</h1></Link></SidebarHeader>
            <SidebarContent><SidebarMenu>{menuItems.map((item) => ( <SidebarMenuItem key={item.href}><Link href={item.href}><SidebarMenuButton isActive={pathname === item.href}><item.icon /><span>{item.label}</span></SidebarMenuButton></Link></SidebarMenuItem> ))}
            {/* ... rest of sidebar menu ... */}
            </SidebarMenu></SidebarContent>
            <SidebarFooter>{/* ... footer ... */}</SidebarFooter>
        </Sidebar>
    );
}
