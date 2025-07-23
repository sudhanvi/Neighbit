'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth, db } from '@/lib/firebase/client';
import { collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuHeader } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Search, Bell, ShoppingCart } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import type { Notification } from '@/lib/types';

function getBreadcrumbs(pathname: string) { const parts = pathname.split('/').filter(Boolean); return [{ href: '/dashboard', label: 'Dashboard' }, ...parts.slice(1).map((part, index) => ({ href: `/${parts.slice(0, index + 2).join('/')}`, label: part.charAt(0).toUpperCase() + part.slice(1) }))]; }

export function AppHeader() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, profile } = useAuth();
  const { itemCount } = useCart();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
      if (!user) return;

      const userNotificationsRef = collection(db, "users", user.uid, "notifications");
      const q = query(userNotificationsRef, orderBy("createdAt", "desc"), limit(10));

      const unsubscribe = onSnapshot(q, (querySnapshot) => {
          const fetchedNotifications: Notification[] = [];
          querySnapshot.forEach((doc) => {
              fetchedNotifications.push({ id: doc.id, ...doc.data() } as Notification);
          });
          setNotifications(fetchedNotifications);
          const unread = fetchedNotifications.filter(n => !n.isRead).length;
          setUnreadCount(unread);
      });

      return () => unsubscribe();
  }, [user]);

  const handleLogout = async () => { try { await signOut(auth); localStorage.clear(); toast({ title: 'Logged Out' }); router.push('/'); } catch (error) { toast({ title: 'Error', variant: 'destructive' }); }};

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-card/80 backdrop-blur-sm px-4 md:px-6">
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <form className="ml-auto flex-1 sm:flex-initial"><div className="relative"><Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" /><Input type="search" placeholder="Search..." className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]" /></div></form>
        
        <Button asChild variant="ghost" size="icon" className="rounded-full relative"><Link href="/cart"><ShoppingCart className="h-5 w-5" />{itemCount > 0 && (<span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{itemCount}</span>)}<span className="sr-only">Open cart</span></Link></Button>
        
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full relative">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (<span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">{unreadCount}</span>)}
                    <span className="sr-only">Toggle notifications</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuHeader><DropdownMenuLabel>Notifications</DropdownMenuLabel></DropdownMenuHeader>
                <DropdownMenuSeparator />
                {notifications.length > 0 ? notifications.map(notif => (
                    <DropdownMenuItem key={notif.id} asChild>
                        <Link href={notif.href} className="flex flex-col items-start gap-1 whitespace-normal">
                            <p className="font-medium">{notif.message}</p>
                            <p className="text-xs text-muted-foreground">{new Date(notif.createdAt).toLocaleString()}</p>
                        </Link>
                    </DropdownMenuItem>
                )) : (<p className="p-2 text-sm text-center text-muted-foreground">No new notifications</p>)}
            </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu><DropdownMenuTrigger asChild><Button variant="secondary" size="icon" className="rounded-full"><Avatar className="h-8 w-8"><AvatarImage src={user?.photoURL ?? undefined} alt={profile?.fullName || ''} /><AvatarFallback>{profile?.fullName?.charAt(0) || 'U'}</AvatarFallback></Avatar><span className="sr-only">Toggle user menu</span></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuLabel>{profile?.fullName || 'My Account'}</DropdownMenuLabel><DropdownMenuSeparator /><DropdownMenuItem asChild><Link href="/profile">Profile</Link></DropdownMenuItem><DropdownMenuItem asChild><Link href="/support">Support</Link></DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
      </div>
    </header>
  );
}
