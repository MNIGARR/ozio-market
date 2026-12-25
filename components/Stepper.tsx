"use client";

import { useCart } from "@/lib/cart";

export default function Stepper({ id, name }: { id: string; name: string }) {
  const { counts, change } = useCart();
  const n = counts[id] ?? 0;
  return (
    <div className="stepper">
      <button type="button" onClick={() => change(id, -1)} disabled={!n} aria-label={`${name}: birini götür`}>−</button>
      <output aria-label={`${name}: say`}>{n}</output>
      <button type="button" onClick={() => change(id, 1)} aria-label={`${name}: birini əlavə et`}>+</button>
    </div>
  );
}
