"use client";

import Link from "next/link";
import { cover, venueOf } from "@/lib/catalog";
import { dateText, money, statusText } from "@/lib/order";
import { useStore } from "@/lib/store";
import { ChestBar } from "./Heroes";
import { Repeat } from "./OrderView";
import css from "./Order.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

export default function OrderList() {
  const { ready, orders } = useStore();
  return (
    <div className={shop.page}>
      <h1>Sifarişlərim</h1>
      {ready && <ChestBar />}
      {!ready ? null : orders.length ? (
        <ul className={css.orders}>
          {orders.map((o) => {
            const v = venueOf(o.venue)!;
            return (
              <li key={o.no}>
                <img src={cover(v)} alt="" width={640} height={360} />
                <div>
                  <h2><Link href={`/sifaris/${o.no}`}>{v.name}</Link></h2>
                  <p>{o.no}, {dateText(o.at)}</p>
                  <p>{o.lines.map((l) => `${l.qty} × ${l.name}`).join(", ")}</p>
                </div>
                <p className={css.state}><b>{money(o.totals.total)}</b><span data-status={o.status}>{statusText(o.status, v.kind)}</span></p>
                <Repeat order={o} />
              </li>
            );
          })}
        </ul>
      ) : (
        <div className={shop.empty}><p>Hələ sifariş verməmisiniz.</p><Link href="/restoranlar" className={ui.btn}>Restoranlara bax</Link> <Link href="/magazalar" className={ui.ghost}>Mağazalara bax</Link></div>
      )}
    </div>
  );
}
