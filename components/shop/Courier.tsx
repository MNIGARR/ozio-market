"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { addressText, hoursText, isOpen, money, phoneOf, type Address } from "@/lib/order";
import { courier, endText, sizeOf, sizes, type End } from "@/lib/parcel";
import { callCourier, useNow, useStore } from "@/lib/store";
import { Route } from "./ParcelView";
import When, { whenText } from "./When";
import { RideScene } from "./scenes";
import { Field, Icon, Radios } from "./ui";
import basket from "./Basket.module.css";
import checkout from "./Checkout.module.css";
import css from "./Courier.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

const blank: End = { street: "", detail: "", name: "", phone: "" };
const parts = [
  { id: "haradan", key: "from", title: "Haradan götürək?", who: "Göndərən" },
  { id: "hara", key: "to", title: "Hara çatdıraq?", who: "Alan" },
] as const;
const pays = ["Göndərən ödəyir", "Alan ödəyir"];
const placeOf = (a: Address) => ({ street: a.street, detail: addressText({ ...a, street: "" }) });
const same = (a: Pick<End, "street" | "detail">, b: Pick<End, "street" | "detail">) => [a, b].map((e) => `${e.street.trim()}|${e.detail.trim()}`.toLocaleLowerCase("az")).every((s, _, all) => s === all[0]);

/** repeat: təkrarlanan sifarişin nömrəsi */
export default function Courier({ repeat }: { repeat: string }) {
  const router = useRouter();
  const now = useNow();
  const { addresses, address, name, phone, parcels } = useStore();
  const old = parcels.find((p) => p.no === repeat);
  const home = addresses.find((a) => a.id === address);

  // null: istifadəçi hələ toxunmayıb, yaddaşdakı ünvan və əlaqə görünür
  const [draft, setDraft] = useState<{ from: End; to: End } | null>(null);
  const [sizeId, setSize] = useState("");
  const [picked, setPicked] = useState("");
  const [pay, setPay] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  // İkiqat klik iki sifariş yaratmasın
  const sent = useRef(false);

  const ends = draft ?? (old ? { from: old.from, to: old.to } : { from: { ...blank, ...(home && placeOf(home)), name, phone }, to: blank });
  const size = sizeOf(sizeId || old?.size || "baglama")!;
  const thePay = pay || old?.pay || pays[0];
  const when = whenText(courier, now, picked);
  const put = (key: "from" | "to", part: Partial<End>) => setDraft({ ...ends, [key]: { ...ends[key], ...part } });

  const bad: Record<string, string> = {};
  for (const { id, key, who } of parts) {
    const e = ends[key];
    if (e.street.trim().length < 4) bad[`${id}-kuce`] = "Küçəni və binanı yazın, məsələn: Nizami küçəsi 12.";
    else if (key === "to" && same(e, ends.from)) bad[`${id}-kuce`] = "Götürmə və çatdırma ünvanı eynidir.";
    if (e.name.trim().length < 2) bad[`${id}-ad`] = `${who} kimdir? Adını yazın.`;
    if (!phoneOf(e.phone)) bad[`${id}-telefon`] = "Nömrəni belə yazın: 050 123 45 67.";
  }
  if (!when) bad.vaxt = "Götürmə vaxtını seçin.";
  const error = (id: string) => (tried ? bad[id] : undefined);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (sent.current) return;
    const first = Object.keys(bad)[0];
    if (first) {
      setTried(true);
      const field = document.getElementById(first);
      field?.scrollIntoView({ block: "center" });
      field?.focus({ preventScroll: true });
      return;
    }
    sent.current = true;
    const clean = (x: End) => ({ street: x.street.trim(), detail: x.detail.trim(), name: x.name.trim(), phone: phoneOf(x.phone)! });
    router.push(`/sifaris/${callCourier({ from: clean(ends.from), to: clean(ends.to), size: size.id, price: size.price, when, pay: thePay, note: note.trim() })}`);
  };

  return (
    <div className={shop.page}>
      <header className={css.head} data-service="catdirilma">
        <h1>Kuryer çağır</h1>
        <p>Sənədi, bağlamanı və ya yükü bir ünvandan götürüb o birinə çatdırırıq.</p>
        <div><RideScene /></div>
      </header>

      <div className={checkout.cols}>
        <form id="kuryer" onSubmit={send} className={checkout.form} noValidate>
          <div className={css.ends}>
            <div>
              {parts.map(({ id, key, title, who }) => {
                const e = ends[key];
                const saved = addresses.map((a) => ({ id: a.id, ...placeOf(a) })).filter((a) => !same(a, ends.from) && !same(a, ends.to));
                return (
                  <section key={id} className={ui.panel}>
                    <h2>{title}</h2>
                    <Field id={`${id}-kuce`} label="Küçə və bina" value={e.street} onChange={(x) => put(key, { street: x.target.value })} error={error(`${id}-kuce`)} placeholder="Nizami küçəsi 12" autoComplete={`section-${id} address-line1`} />
                    <Field id={`${id}-menzil`} label="Mənzil, giriş, mərtəbə" value={e.detail} onChange={(x) => put(key, { detail: x.target.value })} autoComplete={`section-${id} address-line2`} />
                    <div className={`${ui.pair} ${css.who}`}>
                      <Field id={`${id}-ad`} label={who} value={e.name} onChange={(x) => put(key, { name: x.target.value })} error={error(`${id}-ad`)} placeholder="Ad" autoComplete={`section-${id} name`} />
                      <Field id={`${id}-telefon`} label="Telefon" type="tel" inputMode="tel" value={e.phone} onChange={(x) => put(key, { phone: x.target.value })} error={error(`${id}-telefon`)} placeholder="050 123 45 67" autoComplete={`section-${id} tel`} />
                    </div>
                    {saved.length > 0 && (
                      <p className={css.saved}>Ünvanlarım: {saved.map((a) => <button key={a.id} type="button" onClick={() => put(key, { street: a.street, detail: a.detail })}>{endText({ ...blank, ...a })}</button>)}</p>
                    )}
                  </section>
                );
              })}
              <button type="button" className={`${ui.round} ${css.swap}`} onClick={() => setDraft({ from: ends.to, to: ends.from })} aria-label="Ünvanların yerini dəyiş" title="Ünvanların yerini dəyiş"><Icon name="swap" /></button>
            </div>
          </div>

          <section className={ui.panel}>
            <fieldset className={css.sizes}>
              <legend>Nə aparaq?</legend>
              {sizes.map((s) => (
                <label key={s.id}>
                  <input type="radio" name="olcu" checked={s.id === size.id} onChange={() => setSize(s.id)} />
                  <span><Icon name={s.icon} /><b>{s.name}</b><small>{s.text}</small><strong>{money(s.price)}</strong></span>
                </label>
              ))}
            </fieldset>
          </section>

          <section className={ui.panel}>
            <h2>Nə vaxt götürək?</h2>
            {now > 0 && !isOpen(courier, now) && <p className={checkout.hint}>Kuryer {hoursText(courier)} işləyir, uyğun vaxtı seçin.</p>}
            <When id="vaxt" place={courier} at={now} picked={picked} onPick={setPicked} aria-label="Götürmə vaxtı" />
            {error("vaxt") && <p className={ui.error} role="alert">{error("vaxt")}</p>}
          </section>

          <section className={ui.panel}><Radios legend="Kim ödəyir?" name="odenis" options={pays} value={thePay} onChange={setPay} /></section>

          <section className={ui.panel}>
            <label htmlFor="qeyd"><h2>Kuryerə qeyd</h2></label>
            <textarea id="qeyd" className={ui.area} rows={2} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Məsələn: içində şüşə var, ehtiyatlı aparın" />
          </section>
        </form>

        <aside className={`${ui.panel} ${checkout.summary}`} aria-label="Sifarişin hesabı">
          <h2>Marşrut</h2>
          <Route from={ends.from} to={ends.to} />
          <dl className={`${basket.sums} ${css.sums}`}>
            <div><dt>Nə aparılır</dt><dd>{size.name}</dd></div>
            <div><dt>Götürmə vaxtı</dt><dd>{when || "Seçilməyib"}</dd></div>
            <div><dt>Cəmi</dt><dd>{money(size.price)}</dd></div>
          </dl>
          <button type="submit" form="kuryer" className={ui.btn}>Kuryer çağır <span>{money(size.price)}</span></button>
          <p className={css.fine}>Bakı daxilində qiymət məsafədən asılı deyil. Kuryerə nağd və ya kartla ödənilir.</p>
        </aside>
      </div>
    </div>
  );
}
