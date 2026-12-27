"use client";

import Link from "next/link";
import { productOf, type Venue } from "@/lib/catalog";
import { activeHeroes } from "@/lib/heroes";
import { choicesOf, couponOf, couponProblem, imageOf, money, totalsOf, unitPrice, type Totals } from "@/lib/order";
import { setQty, useNow, useStore } from "@/lib/store";
import { Stepper } from "./ui";
import css from "./Basket.module.css";
import ui from "./ui.module.css";

/** Bir məkanın səbəti və hesabı. Kupon yalnız şərtləri ödənəndə, qəhrəman kartı yalnız aktiv olanda sayılır. */
export function useVenueBasket(venue: Venue) {
  const { ready, lines, coupon, orders, heroes } = useStore();
  const now = useNow();
  const mine = lines.filter((l) => productOf(l.product)?.venue === venue.id);
  const picked = couponOf(coupon);
  const before = orders.filter((o) => o.status !== "legv").length;
  const problem = picked ? couponProblem(picked, venue, totalsOf(venue, mine).items, before) : null;
  const active = picked && !problem ? picked : undefined;
  return { ready, lines: mine, totals: totalsOf(venue, mine, active, activeHeroes(heroes, now)), picked, active, problem };
}

export function Lines({ lines }: { lines: ReturnType<typeof useVenueBasket>["lines"] }) {
  return (
    <ul className={css.lines}>
      {lines.map((l) => {
        const p = productOf(l.product)!;
        return (
          <li key={l.key}>
            <img src={imageOf(p, l.choices)} alt="" width={480} height={360} />
            <div>
              <h3>{p.name}</h3>
              {l.choices.length > 0 && <p>{choicesOf(p, l.choices).map((c) => c.name).join(", ")}</p>}
              <b>{money(unitPrice(p, l.choices) * l.qty)}</b>
            </div>
            <Stepper name={p.name} qty={l.qty} onChange={(n) => setQty(l.key, n)} />
          </li>
        );
      })}
    </ul>
  );
}

export function Sums({ totals: t, coupon }: { totals: Totals; coupon?: string }) {
  return (
    <dl className={css.sums}>
      <div><dt>Məhsullar</dt><dd>{money(t.items)}</dd></div>
      {t.discount > 0 && <div><dt>Endirim{coupon && ` (${coupon})`}</dt><dd>−{money(t.discount)}</dd></div>}
      {t.gifts?.map((g) => <div key={g.name}><dt>{g.name}</dt><dd>−{money(g.sum)}</dd></div>)}
      <div><dt>Çatdırılma{t.deliveryBy && ` (${t.deliveryBy})`}</dt><dd>{t.delivery ? money(t.delivery) : "Pulsuz"}</dd></div>
      <div><dt>Cəmi</dt><dd>{money(t.total)}</dd></div>
    </dl>
  );
}

export default function VenueBasket({ venue }: { venue: Venue }) {
  const { lines, totals, active } = useVenueBasket(venue);
  return (
    <>
      <Lines lines={lines} />
      <Sums totals={totals} coupon={active?.code} />
      {totals.toMin > 0 ? (
        <p className={css.note}>Minimum sifariş {money(venue.min)}. Daha {money(totals.toMin)} məhsul əlavə edin.</p>
      ) : (
        <>
          {totals.toFree > 0 && <p className={css.note}>Daha {money(totals.toFree)} alsanız, çatdırılma pulsuz olar.</p>}
          <Link href={`/odenis/${venue.id}`} className={`${ui.btn} ${css.go}`}>Sifarişi rəsmiləşdir</Link>
        </>
      )}
    </>
  );
}
