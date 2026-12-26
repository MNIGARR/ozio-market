"use client";

import Link from "next/link";
import { cover, type Venue } from "@/lib/catalog";
import { hoursText, isOpen, money, rateText } from "@/lib/order";
import { useNow } from "@/lib/store";
import { Icon } from "./ui";
import VenueLogo from "./VenueLogo";
import css from "./Shop.module.css";

export default function VenueCard({ venue: v }: { venue: Venue }) {
  const now = useNow();
  const closed = now > 0 && !isOpen(v, now);
  return (
    <li className={css.venue}>
      <div className={css.photo} data-closed={closed || undefined} style={{ background: v.color }}>
        <img src={cover(v)} alt="" width={640} height={360} loading="lazy" />
        {!v.banner && <VenueLogo venue={v} />}
        {closed ? <span className={css.badge}>Bağlıdır, {hoursText(v)}</span> : v.isNew && <span className={css.badge}>Yeni</span>}
      </div>
      <h3><Link href={`/mekan/${v.id}`}>{v.name}</Link></h3>
      <span className={css.time}>{v.time.join("–")} dəq</span>
      <p className={css.what}>{v.text}</p>
      <p className={css.facts}><span className={css.rate}><Icon name="star" /><span className={css.sr}>Reytinq </span>{rateText(v)}</span><span>Çatdırılma {money(v.fee)}</span></p>
    </li>
  );
}
