"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Counts = Record<string, number>;
type Cart = { counts: Counts; total: number; sum: number; change: (id: string, by: number) => void };

const CartContext = createContext<Cart | null>(null);

export type CartItem = { id: string; name: string; price: number };

/** items və storageKey sabit olmalıdır: hər səhifənin öz səbəti var. */
export function CartProvider({ items, storageKey, children }: { items: CartItem[]; storageKey: string; children: React.ReactNode }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
      const clean: Counts = {};
      for (const { id } of items) if (Number.isInteger(saved?.[id]) && saved[id] > 0) clean[id] = Math.min(saved[id], 99);
      setCounts(clean);
    } catch {
      // Yaddaş bağlıdırsa, süfrə boş başlayır.
    }
  }, [items, storageKey]);

  const change = useCallback((id: string, by: number) => {
    setCounts((prev) => {
      const next = { ...prev, [id]: Math.max(0, Math.min(99, (prev[id] ?? 0) + by)) };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, [storageKey]);

  const value = useMemo(() => {
    const total = items.reduce((n, d) => n + (counts[d.id] ?? 0), 0);
    const sum = items.reduce((n, d) => n + (counts[d.id] ?? 0) * d.price, 0);
    return { counts, total, sum, change };
  }, [counts, change, items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart yalnız CartProvider daxilində işləyir");
  return cart;
}
