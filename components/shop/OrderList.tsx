"use client";

import Link from "next/link";
import { cover, venueOf } from "@/lib/catalog";
import { dateText, money, statusText } from "@/lib/order";
import { endText, sizeOf } from "@/lib/parcel";
import { useStore } from "@/lib/store";
import { ChestBar } from "./Heroes";
import { Repeat } from "./OrderView";
import { Icon } from "./ui";
import courier from "./Courier.module.css";
import css from "./Order.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

export default function OrderList() {
  const { ready, orders, parcels } = useStore();
  const all = [...orders, ...parcels].sort((a, b) => b.at - a.at);
  return (
    <div className={shop.page}>
      <h1>Sifarişlərim</h1>
      {ready && <ChestBar />}
      {!ready ? null : all.length ? (
        <ul className={css.orders}>
          {all.map((o) => {
            if ("from" in o)
              return (
                <li key={o.no}>
                  <i className={courier.mark} data-service="catdirilma"><Icon name={sizeOf(o.size)!.icon} /></i>
                  <div>
                    <h2><Link href={`/sifaris/${o.no}`}>Kuryer: {sizeOf(o.size)!.name.toLocaleLowerCase("az")}</Link></h2>
                    <p>{o.no}, {dateText(o.at)}</p>
                    <p>{endText(o.from)} → {endText(o.to)}</p>
                  </div>
                  <p className={css.state}><b>{money(o.price)}</b><span data-status={o.status}>{statusText(o.status, "kuryer")}</span></p>
                  <Link href={`/kuryer?tekrar=${o.no}`} className={ui.ghost}>Sifarişi təkrarla</Link>
                </li>
              );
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
