"use client";

import Link from "next/link";
import { useState } from "react";
import { cover, menuOf, sectionsOf, type Venue } from "@/lib/catalog";
import { fold, hoursText, isOpen, money, rateText } from "@/lib/order";
import { useNow } from "@/lib/store";
import ProductCard from "./ProductCard";
import { Icon } from "./ui";
import VenueLogo from "./VenueLogo";
import VenueBasket, { useVenueBasket } from "./VenueBasket";
import css from "./Venue.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

export default function VenueMenu({ venue }: { venue: Venue }) {
  const [query, setQuery] = useState("");
  const now = useNow();
  const { totals } = useVenueBasket(venue);
  const food = venue.kind === "restoran";
  const word = fold(query.trim());
  const menu = menuOf(venue.id).filter((p) => fold(`${p.name} ${p.text}`).includes(word));
  const sections = sectionsOf(venue.id).map((name, i) => ({ name, id: `bolme-${i + 1}`, items: menu.filter((p) => p.section === name) })).filter((s) => s.items.length);
  const closed = now > 0 && !isOpen(venue, now);

  return (
    <>
      <div className={css.cover} style={{ background: venue.color }}><img src={cover(venue, true)} alt="" width={1280} height={400} fetchPriority="high" /></div>
      <div className={shop.page}>
      <header className={css.head}>
        <VenueLogo venue={venue} />
        <div>
          <Link href={food ? "/restoranlar" : "/magazalar"} className={ui.link}>{food ? "Bütün restoranlar" : "Bütün mağazalar"}</Link>
          <h1>{venue.name}</h1>
          <p>{venue.text}</p>
          <dl>
            <div><dt>Reytinq</dt><dd className={shop.rate}><Icon name="star" />{rateText(venue)}</dd></div>
            <div><dt>Çatdırılma</dt><dd>{venue.time.join("–")} dəq</dd></div>
            <div><dt>Haqqı</dt><dd>{money(venue.fee)}<small>{money(venue.freeFrom)}-dan pulsuz</small></dd></div>
            <div><dt>Minimum</dt><dd>{money(venue.min)}</dd></div>
            <div><dt>İş saatı</dt><dd>{hoursText(venue)}</dd></div>
          </dl>
          {closed && <p className={css.closed}>İndi bağlıdır. Sifarişi açılış vaxtından sonraya verə bilərsiniz.</p>}
        </div>
      </header>

      <div className={css.cols}>
        <nav className={css.sections} aria-label="Menyu bölmələri">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name}</a>)}
        </nav>

        <div className={css.menu}>
          <input type="search" className={css.find} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`${venue.name}: məhsul axtar`} aria-label="Bu məkanda axtar" />
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.name}</h2>
              <ul className={food ? shop.rows : shop.tiles}>{s.items.map((p) => <ProductCard key={p.id} product={p} view={food ? "row" : "tile"} />)}</ul>
            </section>
          ))}
          {!sections.length && (
            <div className={shop.empty}>
              <p>“{query}” burada yoxdur.</p>
              <button type="button" className={ui.ghost} onClick={() => setQuery("")}>Bütün menyuya qayıt</button>
            </div>
          )}
        </div>

        <aside className={css.basket} aria-label="Səbət">
          <h2>Səbət</h2>
          <VenueBasket venue={venue} />
        </aside>
      </div>

      {totals.count > 0 && <Link href="/sebet" className={css.bottom}><span>Səbətə bax ({totals.count})</span><span>{money(totals.items)}</span></Link>}
      </div>
    </>
  );
}
