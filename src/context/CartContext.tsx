'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const addToCart = (itemToAdd: Omit<CartItem, 'quantity'>) => {
    setCart(prevCart => {
        const existingItem = prevCart.find(item => item.id === itemToAdd.id);
        if (existingItem) {
            return prevCart.map(item => 
                item.id === itemToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
            );
        }
        return [...prevCart, { ...itemToAdd, quantity: 1 }];
    });
    toast({
        title: "Added to Cart!",
        description: `${itemToAdd.name} has been added to your cart.`,
    });
  };

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
