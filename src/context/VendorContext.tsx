'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from './AuthContext';

interface Listing {
    id: number;
    name: string;
    price: number;
    status: 'Active' | 'Archived';
}

interface VendorContextType {
  listings: Listing[];
  loading: boolean;
  addListing: (newListing: Omit<Listing, 'id' | 'status'>) => void;
}

const VendorContext = createContext<VendorContextType | undefined>(undefined);

export const VendorProvider = ({ children }: { children: ReactNode }) => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchListings = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
        const response = await fetch(`/api/listings?userId=${user.uid}`);
        if (!response.ok) throw new Error('Could not fetch listings');
        const data = await response.json();
        setListings(data);
    } catch (error) {
        toast({ title: "Error", description: "Could not load your listings.", variant: "destructive" });
    } finally {
        setLoading(false);
    }
  }, [user, toast]);

  useEffect(() => {
      fetchListings();
  }, [fetchListings]);

  const addListing = async (newListing: Omit<Listing, 'id' | 'status'>) => {
    if (!user) return;
    try {
        const response = await fetch('/api/listings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...newListing, userId: user.uid }),
        });
        if (!response.ok) throw new Error('Failed to create listing');
        toast({ title: "Listing Added!", description: `${newListing.name} is now live.` });
        await fetchListings(); // Refetch to show the new listing
    } catch (error) {
        toast({ title: "Error", description: "Could not create your listing.", variant: "destructive" });
    }
  };

  return (
    <VendorContext.Provider value={{ listings, loading, addListing }}>
      {children}
    </VendorContext.Provider>
  );
};

export const useVendor = () => {
  const context = useContext(VendorContext);
  if (context === undefined) {
    throw new Error('useVendor must be used within a VendorProvider');
  }
  return context;
};
