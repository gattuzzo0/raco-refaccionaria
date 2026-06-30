'use client';

import { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import { toast } from 'sonner';
import { getProduct } from '@/lib/products';

const StoreContext = createContext(null);
export const FREE_SHIPPING = 1500;

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]); // [{ slug, qty }]
  const [wishlist, setWishlist] = useState([]); // [slug]
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage (guard)
  useEffect(() => {
    try {
      const c = JSON.parse(localStorage.getItem('raco_cart') || '[]');
      const w = JSON.parse(localStorage.getItem('raco_wishlist') || '[]');
      if (Array.isArray(c)) setCart(c);
      if (Array.isArray(w)) setWishlist(w);
    } catch (e) {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem('raco_cart', JSON.stringify(cart));
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem('raco_wishlist', JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const addToCart = useCallback((product, qty = 1) => {
    const slug = typeof product === 'string' ? product : product.slug;
    setCart((prev) => {
      const ex = prev.find((i) => i.slug === slug);
      if (ex) return prev.map((i) => (i.slug === slug ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { slug, qty }];
    });
    const p = getProduct(slug);
    toast.success('Agregado al carrito', { description: p?.name });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((slug) => setCart((prev) => prev.filter((i) => i.slug !== slug)), []);

  const updateQty = useCallback((slug, qty) =>
    setCart((prev) => (qty <= 0 ? prev.filter((i) => i.slug !== slug) : prev.map((i) => (i.slug === slug ? { ...i, qty } : i)))), []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((slug) => {
    setWishlist((prev) => {
      if (prev.includes(slug)) {
        toast('Eliminado de favoritos');
        return prev.filter((s) => s !== slug);
      }
      toast.success('Agregado a favoritos');
      return [...prev, slug];
    });
  }, []);

  const cartItems = useMemo(
    () => cart.map((i) => ({ ...i, product: getProduct(i.slug) })).filter((i) => i.product),
    [cart]
  );
  const subtotal = useMemo(() => cartItems.reduce((s, i) => s + i.product.price * i.qty, 0), [cartItems]);
  const count = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);

  const value = {
    cart, cartItems, wishlist, cartOpen, setCartOpen,
    addToCart, removeFromCart, updateQty, clearCart, toggleWishlist,
    subtotal, count, wishlistCount: wishlist.length, hydrated, freeShipping: FREE_SHIPPING,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
