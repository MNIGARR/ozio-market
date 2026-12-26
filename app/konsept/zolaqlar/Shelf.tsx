"use client";
import { useState } from "react";
import { Icon, azn, cut } from "../_ui/kit";
import css from "./zolaqlar.module.css";

const stock = [
  { tab: "Ərzaq", items: [["kruassan", "Kruassan", "1 ədəd", 1.2], ["bal", "Çiçək balı", "500 q", 12.5], ["zeytun-yagi", "Zeytun yağı", "500 ml", 16.5], ["qoz", "Qoz içi", "250 q", 6.8], ["et", "Dana əti", "1 kq", 19.9]] },
  { tab: "Meyvə-tərəvəz", items: [["banan", "Banan", "1 kq", 3.2], ["pomidor", "Pomidor", "1 kq", 2.9], ["portagal", "Portağal", "1 kq", 3.4], ["brokoli", "Brokoli", "1 ədəd", 4.1], ["limon", "Limon", "1 kq", 3.8]] },
  { tab: "Elektronika", items: [["qulaqliq", "Studiya qulaqlığı", "Məftilli", 249], ["galaxy-tab", "Planşet", "11 düym", 429], ["coystik", "Coystik", "Simsiz", 89], ["lampa-masa", "Masa lampası", "LED", 39], ["rubik", "Kubik rubik", "3 x 3", 9.9]] },
  { tab: "İdman və geyim", items: [["stan", "İdman ayaqqabısı", "36-45 ölçü", 169], ["dashiki", "Naxışlı köynək", "S-XXL", 59], ["canta", "Bel çantası", "28 litr", 119], ["basketbol", "Basketbol topu", "7 nömrə", 45], ["debilqe", "Velosiped dəbilqəsi", "M, L", 79]] },
] as { tab: string; items: [string, string, string, number][] }[];

export default function Shelf() {
  const [tab, setTab] = useState(1);
  const [cart, setCart] = useState<Record<string, number>>({ banan: 2, pomidor: 1 });
  const all = stock.flatMap((s) => s.items);
  const total = Object.entries(cart).reduce((s, [id, n]) => s + n * (all.find((i) => i[0] === id)?.[3] ?? 0), 0);
  const count = Object.values(cart).reduce((s, n) => s + n, 0);
  const add = (id: string, by: number) => setCart({ ...cart, [id]: Math.max(0, (cart[id] ?? 0) + by) });
  return (
    <>
      <div className={css.tabs}>
        {stock.map((s, i) => <button key={s.tab} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}>{s.tab}</button>)}
        <output><Icon name="cart" />{count} məhsul, {azn(total)}</output>
      </div>
      <ul className={css.shelf}>
        {stock[tab].items.map(([id, name, note, price]) => (
          <li key={id}>
            <span><img src={cut(id)} alt="" /></span>
            <b>{name}</b><small>{note}</small>
            <div><em>{azn(price)}</em>
              {cart[id] ? <span className={css.step}><button type="button" aria-label={`${name}, azalt`} onClick={() => add(id, -1)}><Icon name="minus" /></button>{cart[id]}<button type="button" aria-label={`${name}, artır`} onClick={() => add(id, 1)}><Icon name="plus" /></button></span>
                : <button type="button" className={css.add} aria-label={`${name}, səbətə at`} onClick={() => add(id, 1)}><Icon name="plus" /></button>}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
