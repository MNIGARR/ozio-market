import type { CSSProperties, ReactNode } from "react";

/** Konsept səhifələrinin ortaq hissələri. Əsas saytın komponentlərindən asılı deyil. */
export const cut = (name: string) => `/konsept/cut/${name}.webp`;

export function Logo({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="Ozio" className={className} style={{
      display: "block", aspectRatio: "1046 / 497", background: "currentColor",
      mask: "url(/konsept/ozio.svg) center / contain no-repeat", WebkitMask: "url(/konsept/ozio.svg) center / contain no-repeat",
    }} />
  );
}

const icons = {
  search: "M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.3-1.4 1.4-4.3-4.3A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z",
  pin: "M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
  cart: "M3 3h2.6l.6 3H21l-2 9H7.7L5 5H3V3Zm5.500 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm9 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM6.700 8l1.200 5h9.500l1.100-5H6.700Z",
  mic: "M12 2a3.500 3.500 0 0 1 3.500 3.500v5a3.500 3.500 0 0 1-7 0v-5A3.500 3.500 0 0 1 12 2Zm-6.500 8.500h2a4.500 4.500 0 0 0 9 0h2a6.500 6.500 0 0 1-5.500 6.400V21h-2v-4.100a6.500 6.500 0 0 1-5.500-6.400Z",
  phone: "M6.500 2.500 10 3l1 5-2.300 1.800a14 14 0 0 0 5.500 5.500L16 13l5 1 .5 3.500c0 2-1.500 4-3.500 4A16.500 16.500 0 0 1 2.500 6c0-2 2-3.500 4-3.500Z",
  plus: "M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7V4Z",
  minus: "M4 11h16v2H4z",
  check: "m9.500 18.500-6-6L5 11l4.500 4.500L19 6l1.500 1.500-11 11Z",
  arrow: "M13.500 5 20.500 12l-7 7-1.400-1.400 4.600-4.600H4v-2h12.700l-4.600-4.600L13.500 5Z",
  clock: "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm1 3v4.600l3.300 3.300-1.400 1.400L11 12.400V7h2Z",
  text: "M8 5h2.200l5 14h-2.300l-1.200-3.600H6.500L5.300 19H3L8 5Zm1.100 2.600L7.200 13.500h3.800L9.100 7.600ZM18 10h1.500l3 9h-1.800l-.6-2h-2.800l-.6 2H15l3-9Zm.8 2.300-1 3.200h2l-1-3.200Z",
};
export type IconName = keyof typeof icons;
export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" style={{ flex: "none" }}><path d={icons[name]} /></svg>;
}

/** Fonsuz məhsul şəkillərindən yığın. x, y: sol və aşağı kənar, w: en, hamısı qabın eninə görə faizlə */
export type Item = { n: string; x: number; y: number; w: number; r?: number; z?: number; src?: string };
export function Pile({ items, className, children }: { items: Item[]; className?: string; children?: ReactNode }) {
  return (
    <div className={className} aria-hidden="true">
      {items.map((i, k) => (
        <img key={k} src={i.src ?? cut(i.n)} alt="" style={{ position: "absolute", left: `${i.x}%`, bottom: `${i.y}%`, width: `${i.w}%`, rotate: `${i.r ?? 0}deg`, zIndex: i.z } as CSSProperties} />
      ))}
      {children}
    </div>
  );
}

/** Server və brauzer eyni mətni versin deyə toLocaleString işlətmirik */
export const azn = (n: number) => `${n.toFixed(2).replace(".", ",")} ₼`;
