"use client";

import { useState } from "react";
import { venueOf, type Group, type Product } from "@/lib/catalog";
import { MAX_QTY, imageOf, money, unitPrice } from "@/lib/order";
import { addLine } from "@/lib/store";
import { Dialog, Stepper } from "./ui";
import css from "./ProductDialog.module.css";
import ui from "./ui.module.css";

export default function ProductDialog({ product: p, onClose }: { product: Product; onClose: () => void }) {
  // Məcburi qruplarda birinci variant hazır seçilir.
  const [chosen, setChosen] = useState(() => p.groups.filter((g) => g.required).map((g) => g.choices[0].id));
  const [qty, setQty] = useState(1);

  const pick = (g: Group, id: string) =>
    setChosen((now) => {
      if (g.many) return now.includes(id) ? now.filter((c) => c !== id) : [...now, id];
      return [...now.filter((c) => !g.choices.some((x) => x.id === c)), id];
    });
  const add = () => {
    addLine(p.id, chosen, qty);
    onClose();
  };

  return (
    <Dialog title={p.name} onClose={onClose}>
      <div className={css.photo}><img src={imageOf(p, chosen)} alt="" width={480} height={360} /></div>
      <div className={css.body}>
        <h2>{p.name}</h2>
        <p className={css.price}><b>{money(p.price)}</b>{p.was && <s>{money(p.was)}</s>}<span>{p.unit}</span></p>
        <p>{p.text}</p>
        <p className={css.from}>{venueOf(p.venue)?.name}</p>

        {p.groups.map((g) => (
          <fieldset key={g.id}>
            <legend>{g.name}{g.many && <small>istəyə görə</small>}</legend>
            {g.choices.map((c) => (
              <label key={c.id}>
                <input type={g.many ? "checkbox" : "radio"} name={g.id} checked={chosen.includes(c.id)} onChange={() => pick(g, c.id)} />
                <span>{c.name}</span>
                {c.price > 0 && <span>+{money(c.price)}</span>}
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className={css.bar}>
        {p.out ? (
          <p>Bu məhsul hazırda bitib.</p>
        ) : (
          <>
            <Stepper name={p.name} qty={qty} min={1} onChange={(n) => setQty(Math.min(MAX_QTY, n))} />
            <button type="button" className={ui.btn} onClick={add}>Səbətə at <span>{money(unitPrice(p, chosen) * qty)}</span></button>
          </>
        )}
      </div>
    </Dialog>
  );
}
