"use client";
import { useState, type CSSProperties } from "react";
import Kente, { weave } from "./Kente";
import { Icon, Pile, type Item } from "../_ui/kit";
import css from "./zolaqlar.module.css";

const bands: { id: string; word: string; stretch: number; line: string; tags: string[]; items: Item[] }[] = [
  { id: "market", word: "Market", stretch: 122, line: "Evə lazım olan hər şey bir rəfdə", tags: ["Ərzaq", "Meyvə-tərəvəz", "Ət", "Elektronika", "İdman", "Geyim"], items: [
    { n: "dashiki", x: 2, y: 22, w: 33, r: -5 }, { n: "qulaqliq", x: 34, y: 27, w: 25, r: 7 }, { n: "canta", x: 60, y: 24, w: 29, r: 4 }, { n: "banan", x: -2, y: 1, w: 35, z: 2 }, { n: "basketbol", x: 31, y: 1, w: 24, z: 2 }, { n: "stan", x: 52, y: 0, w: 42, r: -4, z: 3 } ] },
  { id: "restoran", word: "Restoran", stretch: 96, line: "KFC, McDonald’s, dönər, pizza, suşi", tags: ["Burger", "Dönər", "Pizza", "Kabab", "Suşi", "Şirniyyat"], items: [
    { n: "", src: "/products/fri.webp", x: 0, y: 6, w: 30, r: -8 }, { n: "", src: "/products/kokteyl.webp", x: 78, y: 4, w: 17, r: 6 }, { n: "", src: "/products/pizza.webp", x: 38, y: 16, w: 50 }, { n: "", src: "/products/burger.webp", x: 18, y: 0, w: 46, z: 3 } ] },
  { id: "orqanik", word: "Orqanik", stretch: 106, line: "Bağdan süfrəyə, kimyəvi gübrəsiz", tags: ["Bal", "Yumurta", "Göyərti", "Meyvə", "Yağ", "Süd"], items: [
    { n: "zeytun-yagi", x: 56, y: 10, w: 40 }, { n: "bal", x: 8, y: 14, w: 28 }, { n: "kok", x: 30, y: 6, w: 47, z: 2 }, { n: "nar", x: 0, y: 0, w: 34, z: 3 }, { n: "alma", x: 62, y: -1, w: 38, z: 3 } ] },
  { id: "kuryer", word: "Kuryer", stretch: 124, line: "Açar, sənəd, hədiyyə: qapıdan qapıya", tags: ["Sənəd", "Hədiyyə", "Açar", "Gül", "Böyük bağlama"], items: [] },
  { id: "resept", word: "Resept", stretch: 122, line: "Yeməyi seç, ərzağı birlikdə gəlsin", tags: ["Plov", "Dolma", "Qutab", "Pizza", "Paxlava"], items: [
    { n: "", src: "/dishes/plov.webp", x: 4, y: 4, w: 52 }, { n: "", src: "/dishes/qutab.webp", x: 48, y: 14, w: 46 }, { n: "pomidor", x: 62, y: 0, w: 32, z: 3 } ] },
];

export default function Bands() {
  const [open, setOpen] = useState("market");
  return (
    <div className={css.bands}>
      {bands.map((b) => (
        <section key={b.id} className={css.band} data-id={b.id} data-open={b.id === open || undefined} onMouseEnter={() => setOpen(b.id)}>
          <span className={css.selvedge}><Kente id={`k-${b.id}`} w={weave} vertical /></span>
          <h2><button type="button" aria-expanded={b.id === open} aria-controls={`b-${b.id}`} onClick={() => setOpen(b.id)} onFocus={() => setOpen(b.id)} style={{ "--stretch": `${b.stretch}%` } as CSSProperties}>{b.word}</button></h2>
          <div className={css.more} id={`b-${b.id}`} inert={b.id !== open}>
            <p>{b.line}</p>
            <ul>{b.tags.map((t) => <li key={t}><a href={`#${b.id}`}>{t}</a></li>)}</ul>
          </div>
          {b.id === "kuryer"
            ? <div className={css.moto} aria-hidden="true"><i /><span /></div>
            : <Pile className={css.pile} items={b.items} />}
          <a className={css.enter} href={`#${b.id}`} aria-label={`${b.word} bölməsinə keç`}><Icon name="arrow" size={30} /></a>
        </section>
      ))}
    </div>
  );
}
