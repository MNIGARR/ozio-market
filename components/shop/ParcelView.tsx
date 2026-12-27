import Link from "next/link";
import { dateText, money, statusText, waiting } from "@/lib/order";
import { endText, parcelText, sizeOf, type End, type Parcel } from "@/lib/parcel";
import Game from "./Game";
import { Actions, Progress } from "./OrderStatus";
import css from "./Courier.module.css";
import order from "./Order.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

/** Yolun iki ucu, aralarında xətt */
export const Route = ({ from, to }: { from: End; to: End }) => (
  <ol className={css.path}>
    {[from, to].map((e, i) => (
      <li key={i}><small>{i ? "Hara" : "Haradan"}</small><b>{endText(e) || "Ünvan yazılmayıb"}</b>{(e.name || e.phone) && <span>{[e.name, e.phone].filter(Boolean).join(", ")}</span>}</li>
    ))}
  </ol>
);

export default function ParcelView({ parcel: p }: { parcel: Parcel }) {
  return (
    <div className={shop.page}>
      <Link href="/sifarisler" className={ui.link}>Bütün sifarişlər</Link>
      <h1>{statusText(p.status, "kuryer")}</h1>
      <p className={order.sub}>{p.no}, kuryer. {dateText(p.at)}</p>
      <Progress order={p} kind="kuryer" demo="Kuryer həqiqətən çağırılmır, sifariş yalnız bu brauzerdə saxlanır." />
      {waiting(p.status) && <Game goods="göndərişləri" images={[]} icon={sizeOf(p.size)!.icon} />}
      <div className={order.cols}>
        <section className={ui.panel}><h2>Marşrut</h2><Route from={p.from} to={p.to} /></section>
        <section className={ui.panel}>
          <h2>Göndəriş</h2>
          <dl className={order.facts}>
            <div><dt>Nə aparılır</dt><dd>{sizeOf(p.size)!.name}</dd></div>
            <div><dt>Götürmə vaxtı</dt><dd>{p.when}</dd></div>
            <div><dt>Qiymət</dt><dd>{money(p.price)}</dd></div>
            <div><dt>Ödəniş</dt><dd>{p.pay}</dd></div>
            {p.note && <div><dt>Qeyd</dt><dd>{p.note}</dd></div>}
          </dl>
        </section>
      </div>
      <Actions order={p} text={parcelText(p)}><Link href={`/kuryer?tekrar=${p.no}`} className={ui.ghost}>Sifarişi təkrarla</Link></Actions>
    </div>
  );
}
