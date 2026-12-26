"use client";

import Link from "next/link";
import { useState } from "react";
import { venueOf } from "@/lib/catalog";
import { dateText, money, orderText, statusText, steps, type Order } from "@/lib/order";
import { DEMO, WHATSAPP_NUMBER, ozio } from "@/lib/site";
import { repeatOrder, setStatus, useStore } from "@/lib/store";
import { Sums } from "./VenueBasket";
import { Icon } from "./ui";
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
  const { ready, orders } = useStore();
  const [asking, setAsking] = useState(false);
  const o = orders.find((x) => x.no === no);
  const venue = o && venueOf(o.venue);

  if (!ready) return <div className={shop.page} />;
  if (!o || !venue)
    return (
      <div className={shop.page}>
        <h1>Sifariş tapılmadı</h1>
        <div className={shop.empty}><p>{no} nömrəli sifariş bu brauzerdə yoxdur.</p><Link href="/sifarisler" className={ui.btn}>Sifarişlərim</Link></div>
      </div>
    );

  const at = steps.indexOf(o.status as (typeof steps)[number]);
  const next = steps[at + 1];
  return (
    <div className={shop.page}>
      <Link href="/sifarisler" className={ui.link}>Bütün sifarişlər</Link>
      <h1>{statusText(o.status, venue.kind)}</h1>
      <p className={css.sub}>{o.no}, {venue.name}. {dateText(o.at)}</p>

      {o.status !== "legv" && (
        <ol className={`${ui.panel} ${css.steps}`}>
          {steps.map((s, i) => (
            <li key={s} data-done={i <= at || undefined} aria-current={i === at ? "step" : undefined}><i>{i <= at && <Icon name="check" />}</i>{statusText(s, venue.kind)}</li>
          ))}
        </ol>
      )}

      {DEMO && (
        <div className={css.demo}>
          <p><b>Nümunə rejimi.</b> Sifariş {venue.name} məkanına göndərilmir, yalnız bu brauzerdə saxlanır.</p>
          {o.status !== "legv" && next && <button type="button" className={ui.ghost} onClick={() => setStatus(o.no, next)}>Statusu dəyiş: {statusText(next, venue.kind)}</button>}
        </div>
      )}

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

      <div className={css.actions}>
        {WHATSAPP_NUMBER && o.status === "qebul" && <a className={ui.btn} href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText(o))}`} target="_blank" rel="noreferrer">WhatsApp-la göndər</a>}
        <Repeat order={o} />
        <a className={ui.ghost} href={`tel:${ozio.phone.replace(/ /g, "")}`}>Dəstəyə zəng et</a>
        {o.status === "qebul" && !asking && <button type="button" className={ui.link} onClick={() => setAsking(true)}>Sifarişi ləğv et</button>}
      </div>
      {o.status === "qebul" && asking && (
        <div className={css.ask} role="alert">
          <p>{o.no} ləğv edilsin?</p>
          <button type="button" className={ui.btn} onClick={() => { setStatus(o.no, "legv"); setAsking(false); }}>Bəli, ləğv et</button>
          <button type="button" className={ui.ghost} onClick={() => setAsking(false)}>Xeyr, qalsın</button>
        </div>
      )}
    </div>
  );
}
