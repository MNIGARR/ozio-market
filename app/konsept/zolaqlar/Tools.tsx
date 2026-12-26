"use client";
import { useState } from "react";
import { Icon, azn } from "../_ui/kit";
import css from "./zolaqlar.module.css";

const sizes = [{ id: "S", name: "Zərf, açar", price: 3.5 }, { id: "M", name: "Çanta, gül", price: 5 }, { id: "L", name: "Böyük qutu", price: 8.5 }];

export function Parcel() {
  const [size, setSize] = useState(1);
  return (
    <form className={css.parcel} onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="from3">Haradan<input id="from3" defaultValue="Nərimanov, Təbriz küçəsi 18" /></label>
      <label htmlFor="to3">Haraya<input id="to3" defaultValue="Xətai, Babək prospekti 5" /></label>
      <fieldset><legend>Nə boydadır?</legend>
        {sizes.map((s, i) => <button key={s.id} type="button" aria-pressed={i === size} onClick={() => setSize(i)}><b>{s.id}</b>{s.name}</button>)}
      </fieldset>
      <button type="submit">Kuryer çağır<em>{azn(sizes[size].price)}</em></button>
    </form>
  );
}

const parts: [string, number, string, number][] = [["Un", 125, "q", .2], ["Pomidor", 100, "q", .3], ["Mozzarella", 65, "q", 1.4], ["Zeytun yağı", 10, "ml", .35], ["Reyhan", 5, "q", .3], ["Maya", 2, "q", .1]];

export function Portions() {
  const [n, setN] = useState(4);
  return (
    <div className={css.portions}>
      <div className={css.count}><button type="button" aria-label="Bir nəfər az" disabled={n < 2} onClick={() => setN(n - 1)}><Icon name="minus" /></button><b>{n} nəfər</b><button type="button" aria-label="Bir nəfər çox" disabled={n > 11} onClick={() => setN(n + 1)}><Icon name="plus" /></button></div>
      <ul>{parts.map(([name, amount, unit]) => <li key={name}><b>{amount * n} {unit}</b>{name}</li>)}</ul>
      <button type="button"><Icon name="cart" />Ərzağı səbətə at<em>{azn(parts.reduce((s, p) => s + p[3] * n, 0))}</em></button>
    </div>
  );
}
