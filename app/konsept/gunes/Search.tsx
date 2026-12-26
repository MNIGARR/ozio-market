"use client";
import { useState } from "react";
import { Icon } from "../_ui/kit";
import css from "./gunes.module.css";

const asks = [
  { q: "Banan", where: "Marketdə, 3,20 ₼" },
  { q: "Futbol topu", where: "Marketdə, idman şöbəsində" },
  { q: "Pizza", where: "Restoranlarda, 25 dəqiqəyə" },
  { q: "Dağ balı", where: "Orqanik bölmədə" },
  { q: "Açarımı gətir", where: "Kuryer yola çıxır" },
  { q: "Dolma necə bişir?", where: "Reseptlərdə, ərzağı ilə" },
];

export default function Search() {
  const [q, setQ] = useState(asks[0].q);
  const hit = asks.find((a) => a.q.toLocaleLowerCase("az") === q.trim().toLocaleLowerCase("az"));
  return (
    <div className={css.ask}>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <Icon name="search" size={30} />
        <input id="q2" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nə axtarırsan?" aria-label="Axtarış" />
        <output htmlFor="q2">{hit?.where}</output>
        <button type="submit">Tap</button>
      </form>
      <div className={css.asks}>{asks.map((a) => <button key={a.q} type="button" aria-pressed={a === hit} onClick={() => setQ(a.q)}>{a.q}</button>)}</div>
    </div>
  );
}
