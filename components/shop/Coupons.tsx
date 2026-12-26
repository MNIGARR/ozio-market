"use client";

import { coupons, money } from "@/lib/order";
import { pickCoupon, useStore } from "@/lib/store";
import css from "./Pages.module.css";
import ui from "./ui.module.css";

export default function Coupons() {
  const { coupon } = useStore();
  return (
    <ul className={css.coupons}>
      {coupons.map((c) => (
        <li key={c.code} data-on={coupon === c.code || undefined}>
          <h2>{c.name}</h2>
          <p>{c.text}</p>
          <p className={css.code}>Kod: <b>{c.code}</b>, minimum {money(c.min)}</p>
          {coupon === c.code
            ? <button type="button" className={ui.ghost} onClick={() => pickCoupon("")}>Seçilib, geri götür</button>
            : <button type="button" className={ui.btn} onClick={() => pickCoupon(c.code)}>Səbətdə istifadə et</button>}
        </li>
      ))}
    </ul>
  );
}
