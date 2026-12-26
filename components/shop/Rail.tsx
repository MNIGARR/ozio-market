"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Venue } from "@/lib/catalog";
import { isOpen } from "@/lib/order";
import { useNow } from "@/lib/store";
import { Icon } from "./ui";
import VenueCard from "./VenueCard";
import shop from "./Shop.module.css";
import css from "./Rail.module.css";
import ui from "./ui.module.css";

/** Yana sürüşən sıra. Oxlar animasiyasız sürüşdürür, sığan sırada görünmür. */
export default function Rail({ title, href, size, children }: { title: string; href?: string; size?: "wide" | "small"; children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState({ start: true, end: true });
  const measure = () => {
    const el = list.current;
    if (!el) return;
    const start = el.scrollLeft < 4, end = el.scrollLeft + el.clientWidth > el.scrollWidth - 4;
    setAt((old) => (old.start === start && old.end === end ? old : { start, end }));
  };
  useEffect(() => {
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(list.current!);
    return () => watch.disconnect();
  }, []);
  // Hər basışda bir tam səhifə
  const move = (side: number) => { const el = list.current!; el.scrollBy({ left: side * (el.clientWidth + parseFloat(getComputedStyle(el).columnGap)), behavior: "instant" }); };

  return (
    <section className={css.rail}>
      <div className={shop.title}>
        <h2>{title}</h2>
        <div className={css.tools}>
          {href && <Link href={href} className={ui.link} aria-label={`${title}: hamısına bax`}>Hamısına bax</Link>}
          {!(at.start && at.end) && (
            <div className={css.arrows}>
              <button type="button" className={ui.round} onClick={() => move(-1)} disabled={at.start} aria-label={`${title}: geri`}><Icon name="left" /></button>
              <button type="button" className={ui.round} onClick={() => move(1)} disabled={at.end} aria-label={`${title}: irəli`}><Icon name="right" /></button>
            </div>
          )}
        </div>
      </div>
      <ul ref={list} className={css.list} data-size={size} onScroll={measure}>{children}</ul>
    </section>
  );
}

/** Məkan sırası: bağlı olanlar sona düşür */
export function VenueRail({ title, href, venues }: { title: string; href?: string; venues: Venue[] }) {
  const now = useNow();
  const sorted = now ? [...venues].sort((a, b) => Number(isOpen(b, now)) - Number(isOpen(a, now))) : venues;
  // key: sıra dəyişəndə brauzer köhnə kartın arxasınca sürüşməsin
  return <Rail key={sorted[0].id} title={title} href={href} size="wide">{sorted.map((v) => <VenueCard key={v.id} venue={v} />)}</Rail>;
}
