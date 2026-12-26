"use client";

import Link from "next/link";
import { venues } from "@/lib/catalog";
import { totalsOf } from "@/lib/order";
import { clearVenue, useStore } from "@/lib/store";
import VenueBasket from "./VenueBasket";
import css from "./Basket.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

export default function BasketView() {
  const { ready, lines } = useStore();
  const full = venues.filter((v) => totalsOf(v, lines).count > 0);
  return (
    <div className={shop.page}>
      <h1>Səbət</h1>
      {!ready ? null : full.length ? (
        <>
          {full.length > 1 && <p className={css.many}>Hər məkan öz kuryeri ilə göndərir, ona görə sifarişlər ayrı-ayrı rəsmiləşir.</p>}
          <div className={css.baskets}>
            {full.map((v) => (
              <section key={v.id} className={css.panel}>
                <header>
                  <h2><Link href={`/mekan/${v.id}`}>{v.name}</Link></h2>
                  <button type="button" className={ui.link} onClick={() => clearVenue(v.id)} aria-label={`${v.name}: səbəti boşalt`}>Boşalt</button>
                </header>
                <VenueBasket venue={v} />
              </section>
            ))}
          </div>
        </>
      ) : (
        <div className={shop.empty}>
          <p>Səbət hələ boşdur.</p>
          <Link href="/restoranlar" className={ui.btn}>Restoranlara bax</Link> <Link href="/magazalar" className={ui.ghost}>Mağazalara bax</Link>
        </div>
      )}
    </div>
  );
}
