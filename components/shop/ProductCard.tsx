"use client";

import Link from "next/link";
import { venueOf, type Product } from "@/lib/catalog";
import { money } from "@/lib/order";
import { addLine, setQty, useStore } from "@/lib/store";
import { useDialogs } from "./Frame";
import { Stepper } from "./ui";
import css from "./Shop.module.css";

/** row: mətn solda, şəkil sağda (menyu). tile: şəkil yuxarıda (rəf). */
export default function ProductCard({ product: p, view, showVenue }: { product: Product; view: "row" | "tile"; showVenue?: boolean }) {
  const { lines } = useStore();
  const { openProduct } = useDialogs();
  const mine = lines.filter((l) => l.product === p.id);
  const qty = mine.reduce((n, l) => n + l.qty, 0);
  const venue = showVenue && venueOf(p.venue);
  const from = p.groups.some((g) => g.required && g.choices.some((c) => c.price > 0));

  return (
    <li className={view === "row" ? css.row : css.tile} data-out={p.out || undefined}>
      <div className={css.photo}>
        <img src={p.image} alt="" width={480} height={360} loading="lazy" />
        {p.was && !p.out && <span className={css.sale}>−{Math.round((1 - p.price / p.was) * 100)}%</span>}
        <div className={css.add}>
          {p.out ? null : qty > 0 && !p.groups.length ? (
            <Stepper name={p.name} qty={qty} onChange={(n) => setQty(mine[0].key, n)} />
          ) : (
            <button type="button" className={css.plus} data-on={qty > 0 || undefined} onClick={() => (p.groups.length ? openProduct(p.id) : addLine(p.id))} aria-label={`${p.name}: ${p.groups.length ? "seçin və səbətə atın" : "səbətə at"}${qty ? `. Səbətdə ${qty}` : ""}`}>
              {qty || "+"}
            </button>
          )}
        </div>
      </div>
      <div className={css.info}>
        <h3><button type="button" onClick={() => openProduct(p.id)}>{p.name}</button></h3>
        {venue && <Link href={`/mekan/${venue.id}`}>{venue.name}</Link>}
        {view === "row" ? <p className={css.text}>{p.text}</p> : <p>{p.unit}</p>}
        <p className={css.price} data-sale={(p.was && !p.out) || undefined}>
          {p.out ? <b>Bitib</b> : <><b>{money(p.price)}{from && "-dan"}</b>{p.was && <s><span className={css.sr}>Əvvəlki qiymət: </span>{money(p.was)}</s>}</>}
          {view === "row" && <span>{p.unit}</span>}
        </p>
      </div>
    </li>
  );
}
