"use client";

import { catalog, dishes, fullPrice, sets } from "@/lib/dishes";
import { useCart } from "@/lib/cart";
import { WHATSAPP_NUMBER } from "@/lib/site";
import Stepper from "./Stepper";

export default function Table() {
  const { counts, total, sum, change } = useCart();
  const lines = catalog.filter((d) => counts[d.id]).map((d) => `${d.name}: ${counts[d.id]}`);
  const message = `Salam! Dadistandan sifariş vermək istəyirəm.\n${lines.join("\n")}\nCəmi: ${sum} ₼`;

  return (
    <section id="sufre" className="table">
      <div className="table-head">
        <h2>Süfrəni özünüz açın</h2>
        <p>Boşqaba toxunun, qab süfrəyə düşsün.</p>
      </div>

      <div className="cloth">
        <ul>
          {dishes.map((d) => (
            <li key={d.id} data-on={counts[d.id] ? true : undefined}>
              <button type="button" className="setting" onClick={() => change(d.id, 1)} aria-label={`${d.name}, ${d.price} manat, süfrəyə qoy`}>
                <img src={`/dishes/${d.id}.webp`} alt="" loading="lazy" draggable={false} />
              </button>
              <h3>{d.name}</h3>
              <p>{d.price} ₼</p>
              <Stepper id={d.id} name={d.name} />
            </li>
          ))}
        </ul>
      </div>

      <div id="destler" className="sets">
        <h2>Dəstlə götürün, az ödəyin</h2>
        <ul>
          {sets.map((s) => (
            <li key={s.id}>
              <div className="stack" aria-hidden="true">
                {s.items.map((id) => <img key={id} src={`/dishes/${id}.webp`} alt="" loading="lazy" draggable={false} />)}
              </div>
              <div>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
              <p className="cost">
                <strong>{s.price} ₼</strong>
                <span>Ayrı-ayrı <s>{fullPrice(s)} ₼</s></span>
              </p>
              <Stepper id={s.id} name={s.name} />
            </li>
          ))}
        </ul>
      </div>

      <div className="bill">
        {total ? (
          <>
            <p><strong>{sum} ₼</strong> süfrədə {total} seçim var</p>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">WhatsApp ilə sifariş et</a>
          </>
        ) : (
          <p>Süfrə hələ boşdur. Qutabdan başlayın, paxlava sona qalsın.</p>
        )}
      </div>
    </section>
  );
}
