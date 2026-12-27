"use client";

import Link from "next/link";
import { useState } from "react";
import { productOf, venueOf } from "@/lib/catalog";
import { dateText, imageOf, money, orderText, statusText, waiting, type Order } from "@/lib/order";
import { repeatOrder, useStore } from "@/lib/store";
import Game from "./Game";
import { ChestBar } from "./Heroes";
import { Actions, Progress } from "./OrderStatus";
import ParcelView from "./ParcelView";
import { Sums } from "./VenueBasket";
import css from "./Order.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

export function Repeat({ order }: { order: Order }) {
  const [done, setDone] = useState<string[] | null>(null);
  if (!done) return <button type="button" className={ui.ghost} onClick={() => setDone(repeatOrder(order))}>Sifarişi təkrarla</button>;
  const added = done.length < order.lines.length;
  return (
    <p className={css.repeat} role="status">
      {added && <Link href="/sebet" className={ui.btn}>Səbətə keç</Link>}
      {done.length > 0 && <span>Hazırda satılmır: {done.join(", ")}.</span>}
    </p>
  );
}

export default function OrderView({ no }: { no: string }) {
  const { ready, orders, parcels } = useStore();
  const parcel = parcels.find((p) => p.no === no);
  const o = orders.find((x) => x.no === no);
  const venue = o && venueOf(o.venue);

  if (!ready) return <div className={shop.page} />;
  if (parcel) return <ParcelView parcel={parcel} />;
  if (!o || !venue)
    return (
      <div className={shop.page}>
        <h1>Sifariş tapılmadı</h1>
        <div className={shop.empty}><p>{no} nömrəli sifariş bu brauzerdə yoxdur.</p><Link href="/sifarisler" className={ui.btn}>Sifarişlərim</Link></div>
      </div>
    );

  // Oyunda yığılanlar: bu sifarişin öz məhsulları
  const images = o.lines.flatMap((l) => { const p = productOf(l.product); return p ? [imageOf(p, l.choices)] : []; });
  return (
    <div className={shop.page}>
      <Link href="/sifarisler" className={ui.link}>Bütün sifarişlər</Link>
      <h1>{statusText(o.status, venue.kind)}</h1>
      <p className={css.sub}>{o.no}, {venue.name}. {dateText(o.at)}</p>

      <Progress order={o} kind={venue.kind} demo={`Sifariş ${venue.name} məkanına göndərilmir, yalnız bu brauzerdə saxlanır.`} />
      {o.status !== "legv" && <ChestBar />}
      {waiting(o.status) && <Game goods="sifarişinizdəki məhsulları" images={[...new Set(images)]} icon="bag" />}
      <div className={css.cols}>
        <section className={ui.panel}>
          <h2>Məhsullar</h2>
          <ul className={css.lines}>{o.lines.map((l) => <li key={l.key}><span>{l.qty} × {l.name}{l.detail && <small>{l.detail}</small>}</span><b>{money(l.sum)}</b></li>)}</ul>
          <Sums totals={o.totals} coupon={o.coupon} />
        </section>
        <section className={ui.panel}>
          <h2>Çatdırılma</h2>
          <dl className={css.facts}>
            <div><dt>Ünvan</dt><dd>{o.address}{o.courierNote && <small>{o.courierNote}</small>}</dd></div>
            <div><dt>Vaxt</dt><dd>{o.when}</dd></div>
            <div><dt>Alıcı</dt><dd>{o.name}, {o.phone}</dd></div>
            <div><dt>Ödəniş</dt><dd>{o.pay}</dd></div>
            <div><dt>Məhsul olmasa</dt><dd>{o.missing}</dd></div>
            {o.note && <div><dt>Qeyd</dt><dd>{o.note}</dd></div>}
          </dl>
        </section>
      </div>

      <Actions order={o} text={orderText(o)}><Repeat order={o} /></Actions>
    </div>
  );
}
