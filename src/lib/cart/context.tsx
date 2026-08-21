"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductBySlug, type Product } from "@/lib/products";

export interface CartLine {
  slug: string;
  size: string;
  color?: string;
  quantity: number;
}

export interface CartLineWithProduct extends CartLine {
  product: Product;
}

interface CartContextValue {
  lines: CartLine[];
  linesWithProducts: CartLineWithProduct[];
  itemCount: number;
  subtotalUSD: number;
  addItem: (line: CartLine) => void;
  updateQuantity: (slug: string, size: string, color: string | undefined, quantity: number) => void;
  removeItem: (slug: string, size: string, color: string | undefined) => void;
  clearCart: () => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "colt-cart-v1";

function sameLine(a: CartLine, slug: string, size: string, color?: string) {
  return a.slug === slug && a.size === size && (a.color ?? "") === (color ?? "");
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage, must run after mount to avoid an SSR mismatch
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // storage unavailable (private mode, quota) — cart just won't persist
    }
  }, [lines, hydrated]);

  const addItem = useCallback((line: CartLine) => {
    setLines((prev) => {
      const existing = prev.find((l) => sameLine(l, line.slug, line.size, line.color));
      if (existing) {
        return prev.map((l) =>
          sameLine(l, line.slug, line.size, line.color) ? { ...l, quantity: l.quantity + line.quantity } : l
        );
      }
      return [...prev, line];
    });
    setDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((slug: string, size: string, color: string | undefined, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => !sameLine(l, slug, size, color))
        : prev.map((l) => (sameLine(l, slug, size, color) ? { ...l, quantity } : l))
    );
  }, []);

  const removeItem = useCallback((slug: string, size: string, color: string | undefined) => {
    setLines((prev) => prev.filter((l) => !sameLine(l, slug, size, color)));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const linesWithProducts = useMemo<CartLineWithProduct[]>(
    () =>
      lines
        .map((line) => {
          const product = getProductBySlug(line.slug);
          return product ? { ...line, product } : null;
        })
        .filter((l): l is CartLineWithProduct => l !== null),
    [lines]
  );

  const itemCount = useMemo(() => lines.reduce((sum, l) => sum + l.quantity, 0), [lines]);

  const subtotalUSD = useMemo(
    () => linesWithProducts.reduce((sum, l) => sum + l.product.priceUSD * l.quantity, 0),
    [linesWithProducts]
  );

  const value = useMemo(
    () => ({
      lines,
      linesWithProducts,
      itemCount,
      subtotalUSD,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
    }),
    [lines, linesWithProducts, itemCount, subtotalUSD, addItem, updateQuantity, removeItem, clearCart, isDrawerOpen, openDrawer, closeDrawer]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
