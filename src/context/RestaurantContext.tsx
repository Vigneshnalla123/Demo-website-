import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { MenuItem, RestaurantConfig } from '../types/restaurant';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface RestaurantContextValue {
  config: RestaurantConfig;
  cart: CartEntry[];
  totalItems: number;
  subtotal: number;
  taxAmount: number;
  total: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (item: MenuItem) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  prefilledReservationNote: string;
  setPrefilledReservationNote: (note: string) => void;
  cartFeedback: string | null;
}

const RestaurantContext = createContext<RestaurantContextValue | undefined>(undefined);

interface RestaurantProviderProps {
  config?: RestaurantConfig;
  children: React.ReactNode;
}

export function RestaurantProvider({
  config = DEFAULT_RESTAURANT_CONFIG,
  children,
}: RestaurantProviderProps) {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [prefilledReservationNote, setPrefilledReservationNote] = useState('');
  const [cartFeedback, setCartFeedback] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const { colors, typography } = config.theme;
    root.style.setProperty('--color-charcoal', colors.charcoal);
    root.style.setProperty('--color-ivory', colors.ivory);
    root.style.setProperty('--color-gold', colors.gold);
    root.style.setProperty('--color-gold-accessible', colors.goldAccessible);
    root.style.setProperty('--color-beige', colors.beige);
    root.style.setProperty('--color-white', colors.white);
    root.style.setProperty('--font-serif', typography.serifFont);
    root.style.setProperty('--font-sans', typography.sansFont);
    document.title = `${config.brand.name} — Modern European & Indian Fine Dining`;
  }, [config]);

  useEffect(() => {
    if (!cartFeedback) return;
    const timer = window.setTimeout(() => setCartFeedback(null), 2600);
    return () => window.clearTimeout(timer);
  }, [cartFeedback]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setCartFeedback(`Added ${item.name} to your order enquiry.`);
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getItemQuantity = (itemId: string) => {
    return cart.find((entry) => entry.item.id === itemId)?.quantity ?? 0;
  };

  const { totalItems, subtotal, taxAmount, total } = useMemo(() => {
    const itemsCount = cart.reduce((acc, entry) => acc + entry.quantity, 0);
    const sub = cart.reduce((acc, entry) => acc + entry.item.priceInr * entry.quantity, 0);
    const tax = Math.round((sub * config.ordering.taxRatePercent) / 100);
    return {
      totalItems: itemsCount,
      subtotal: sub,
      taxAmount: tax,
      total: sub + tax,
    };
  }, [cart, config.ordering.taxRatePercent]);

  const value: RestaurantContextValue = {
    config,
    cart,
    totalItems,
    subtotal,
    taxAmount,
    total,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getItemQuantity,
    prefilledReservationNote,
    setPrefilledReservationNote,
    cartFeedback,
  };

  return <RestaurantContext.Provider value={value}>{children}</RestaurantContext.Provider>;
}

export function useRestaurant(): RestaurantContextValue {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurant must be used inside RestaurantProvider');
  }
  return context;
}
