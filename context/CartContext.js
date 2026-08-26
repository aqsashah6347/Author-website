"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "sas-cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // load any saved cart once, on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch (err) {
      console.error("Failed to read cart from storage", err);
    } finally {
      setHydrated(true);
    }
  }, []);

  // persist on every change, once we've finished the initial load
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.error("Failed to save cart to storage", err);
    }
  }, [items, hydrated]);

  const addToCart = (book, quantity = 1) => {
    setItems((prev) => {
      const maxQty = book.stock ?? Infinity;
      const existing = prev.find((i) => i.slug === book.slug);
      if (existing) {
        const nextQty = Math.min(existing.quantity + quantity, maxQty);
        return prev.map((i) =>
          i.slug === book.slug ? { ...i, quantity: nextQty } : i
        );
      }
      return [
        ...prev,
        {
          slug: book.slug,
          title: book.title,
          author: book.author,
          price: book.price,
          cover: book.cover,
          format: book.format,
          stock: book.stock,
          quantity: Math.min(quantity, maxQty),
        },
      ];
    });
    setIsOpen(true);
  };

  const removeFromCart = (slug) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  };

  const updateQuantity = (slug, quantity) => {
    setItems((prev) =>
      prev.map((i) =>
        i.slug === slug
          ? {
              ...i,
              quantity: Math.max(1, Math.min(quantity, i.stock ?? Infinity)),
            }
          : i
      )
    );
  };

  const clearCart = () => setItems([]);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );

  const value = {
    items,
    isOpen,
    itemCount,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
  };

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}