'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';

// Define the shape of a listing
interface Listing {
    id: number;
    name: string;
    price: number;
    status: 'Active' | 'Archived';
}

// Dummy data to start with
const initialListings: Listing[] = [
  { id: 1, name: 'Organic Cow Milk (1L)', price: 65, status: 'Active' },
  { id: 2, name: 'Fresh Paneer (200g)', price: 80, status: 'Active' },
  { id: 3, name: 'Ghee (500ml)', price: 350, status: 'Archived' },
];

interface VendorContextType {
  listings: Listing[];
  addListing: (newListing: Omit<Listing, 'id' | 'status'>) => void;
}

const VendorContext = createContext<VendorContextType | undefined>(undefined);

export const VendorProvider = ({ children }: { children: ReactNode }) => {
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const { toast } = useToast();

  const addListing = (newListing: Omit<Listing, 'id' | 'status'>) => {
    const listingToAdd: Listing = {
        ...newListing,
        id: listings.length + 1, // Simple ID generation for the prototype
        status: 'Active',
    };
    setListings(prevListings => [listingToAdd, ...prevListings]);
    toast({
        title: "Listing Added!",
        description: `${newListing.name} is now live in the marketplace.`,
    });
  };

  return (
    <VendorContext.Provider value={{ listings, addListing }}>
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
