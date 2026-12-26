"use client";
import { useState } from "react";
import { Icon, azn } from "../_ui/kit";
import css from "./qapilar.module.css";

const parts = [
  { name: "Uzundənli düyü", amount: "500 q", price: 3.2 },
  { name: "Quzu əti", amount: "600 q", price: 13.8 },
  { name: "Kərə yağı", amount: "150 q", price: 3.4 },
  { name: "Ərik qurusu, kişmiş", amount: "200 q", price: 4.1 },
  { name: "Şabalıd", amount: "150 q", price: 2.9 },
  { name: "Zəfəran", amount: "1 q", price: 5 },
];

export default function Recipe() {
  const [have, setHave] = useState<string[]>(["Zəfəran"]);
  const need = parts.filter((p) => !have.includes(p.name));
  return (
    <div className={css.card}>
      <h2>Şah plovu bişir</h2>
      <p>Evdə olanı siyahıdan çıxar, qalanını biz gətirək. 6 nəfərlik.</p>
      <ul>
        {parts.map((p, i) => {
          const on = !have.includes(p.name);
          return (
            <li key={p.name}>
              <input id={`plov-${i}`} type="checkbox" checked={on} onChange={() => setHave(on ? [...have, p.name] : have.filter((n) => n !== p.name))} />
              <label htmlFor={`plov-${i}`}><i><Icon name="check" size={18} /></i><b>{p.name}</b><span>{on ? p.amount : "evdə var"}</span><em>{azn(p.price)}</em></label>
            </li>
          );
        })}
      </ul>
      <button type="button" disabled={!need.length}><Icon name="cart" />{need.length} məhsulu səbətə at<em>{azn(need.reduce((s, p) => s + p.price, 0))}</em></button>
    </div>
  );
}
