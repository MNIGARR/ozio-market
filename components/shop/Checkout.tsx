"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { Venue } from "@/lib/catalog";
import { addressText, couponOf, isOpen, money, phoneOf, slotsOf, toOrderLines } from "@/lib/order";
import { pickAddress, pickCoupon, placeOrder, saveContact, useNow, useStore } from "@/lib/store";
import { AddressForm } from "./AddressDialog";
import { useDialogs } from "./Frame";
import { Sums, useVenueBasket } from "./VenueBasket";
import { Field, Radios } from "./ui";
import css from "./Checkout.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

const NOW = "indi";
const pays = ["Qapıda nağd", "Qapıda kartla"];

export default function Checkout({ venue }: { venue: Venue }) {
  const router = useRouter();
  const now = useNow();
  const { openAddress } = useDialogs();
  const store = useStore();
  const { ready, lines, totals, picked, active, problem } = useVenueBasket(venue);
  const missings = venue.kind === "magaza" ? ["Mənə zəng edin", "Oxşarını qoyun", "Siyahıdan çıxarın"] : ["Mənə zəng edin", "Siyahıdan çıxarın"];

  // null: istifadəçi hələ toxunmayıb, yaddaşdakı məlumat görünür
  const [name, setName] = useState<string | null>(null);
  const [phone, setPhone] = useState<string | null>(null);
  const [when, setWhen] = useState("");
  const [pay, setPay] = useState(pays[0]);
  const [missing, setMissing] = useState(missings[0]);
  const [note, setNote] = useState("");
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placed, setPlaced] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  if (!ready || !now || placed) return <div className={shop.page}><h1>Sifarişi rəsmiləşdir</h1></div>;
  if (!lines.length || totals.toMin > 0)
    return (
      <div className={shop.page}>
        <h1>Sifarişi rəsmiləşdir</h1>
        <div className={shop.empty}>
          <p>{lines.length ? `${venue.name} üçün minimum sifariş ${money(venue.min)}. Daha ${money(totals.toMin)} məhsul əlavə edin.` : `${venue.name} səbəti boşdur.`}</p>
          <Link href={`/mekan/${venue.id}`} className={ui.btn}>Menyuya qayıt</Link>
        </div>
      </div>
    );

  const open = isOpen(venue, now);
  const days = slotsOf(venue, now);
  const all = days.flatMap((d) => d.slots.map((s) => `${d.day}, ${s}`));
  // Seçilmiş aralıq keçibsə, seçim boş sayılır.
  const time = when === NOW || !when ? (open ? NOW : "") : all.includes(when) ? when : "";
  const place = store.addresses.find((a) => a.id === store.address);
  const theName = name ?? store.name;
  const thePhone = phone ?? store.phone;

  const applyCode = () => {
    const found = couponOf(code);
    if (!found) return setCodeError(code.trim() ? "Belə kupon yoxdur. Kodu yoxlayın." : "Kupon kodunu yazın.");
    setCodeError("");
    setCode("");
    pickCoupon(found.code);
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const tel = phoneOf(thePhone);
    const bad: Record<string, string> = {};
    if (!place) bad.unvan = "Çatdırılma ünvanını əlavə edin.";
    if (!time) bad.vaxt = "Çatdırılma vaxtını seçin.";
    if (theName.trim().length < 2) bad.ad = "Adınızı yazın.";
    if (!tel) bad.telefon = "Nömrəni belə yazın: 050 123 45 67.";
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) {
      const box = form.current?.querySelector<HTMLElement>(`[data-part="${first}"]`);
      box?.scrollIntoView({ block: "center" });
      box?.querySelector<HTMLElement>("input, select, button")?.focus({ preventScroll: true });
      return;
    }
    setPlaced(true);
    saveContact(theName.trim(), tel!);
    const no = placeOrder({
      venue: venue.id, lines: toOrderLines(lines), totals, coupon: active?.code ?? "",
      address: addressText(place!), courierNote: place!.note, name: theName.trim(), phone: tel!,
      when: time === NOW ? `İndi, ${venue.time.join("–")} dəqiqəyə` : time, pay, missing, note: note.trim(),
    });
    router.push(`/sifaris/${no}`);
  };

  return (
    <div className={shop.page}>
      <Link href="/sebet" className={ui.link}>Səbətə qayıt</Link>
      <h1>Sifarişi rəsmiləşdir</h1>
      <div className={css.cols}>
        <form id="sifaris" ref={form} onSubmit={send} className={css.form} noValidate>
          <section className={ui.panel} data-part="unvan">
            <h2>Ünvan</h2>
            {store.addresses.length ? (
              <>
                <ul className={css.places}>
                  {store.addresses.map((a) => (
                    <li key={a.id}>
                      <label><input type="radio" name="unvan" checked={a.id === store.address} onChange={() => pickAddress(a.id)} /><span>{addressText(a)}{a.note && <small>{a.note}</small>}</span></label>
                      <button type="button" className={ui.link} onClick={() => openAddress(a.id)} aria-label={`${addressText(a)}: dəyiş`}>Dəyiş</button>
                    </li>
                  ))}
                </ul>
                <button type="button" className={ui.link} onClick={() => openAddress("yeni")}>Başqa ünvan əlavə et</button>
              </>
            ) : (
              <button type="button" className={ui.ghost} onClick={() => openAddress("yeni")}>Ünvan əlavə et</button>
            )}
            {errors.unvan && !place && <p className={ui.error} role="alert">{errors.unvan}</p>}
          </section>

          <section className={ui.panel} data-part="vaxt">
            <h2>Nə vaxt çatdıraq?</h2>
            {!open && <p className={css.hint}>{venue.name} indi bağlıdır, uyğun vaxtı seçin.</p>}
            <select className={ui.select} value={time} onChange={(e) => setWhen(e.target.value)} aria-label="Çatdırılma vaxtı">
              {open ? <option value={NOW}>İndi, {venue.time.join("–")} dəqiqəyə</option> : <option value="" disabled>Vaxt seçin</option>}
              {days.map((d) => <optgroup key={d.day} label={d.day}>{d.slots.map((s) => <option key={s} value={`${d.day}, ${s}`}>{d.day}, {s}</option>)}</optgroup>)}
            </select>
            {errors.vaxt && !time && <p className={ui.error} role="alert">{errors.vaxt}</p>}
          </section>

          <section className={ui.panel}>
            <h2>Əlaqə</h2>
            <div className={ui.pair}>
              <div data-part="ad"><Field id="ad" label="Ad" value={theName} onChange={(e) => setName(e.target.value)} error={theName.trim().length < 2 ? errors.ad : undefined} autoComplete="name" /></div>
              <div data-part="telefon"><Field id="telefon" label="Telefon" type="tel" inputMode="tel" value={thePhone} onChange={(e) => setPhone(e.target.value)} error={phoneOf(thePhone) ? undefined : errors.telefon} placeholder="050 123 45 67" autoComplete="tel" /></div>
            </div>
          </section>

          <section className={ui.panel}><Radios legend="Ödəniş" name="odenis" options={pays} value={pay} onChange={setPay} /></section>
          <section className={ui.panel}><Radios legend="Məhsul olmasa" name="olmasa" options={missings} value={missing} onChange={setMissing} /></section>
          <section className={ui.panel}>
            <label htmlFor="qeyd"><h2>Sifarişə qeyd</h2></label>
            <textarea id="qeyd" className={ui.area} rows={2} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} placeholder={venue.kind === "restoran" ? "Məsələn: çəngəl-bıçaq qoymayın" : "Məsələn: banan bir az yaşıl olsun"} />
          </section>
        </form>

        <aside className={`${ui.panel} ${css.summary}`} aria-label="Sifarişin hesabı">
          <h2>{venue.name}</h2>
          <ul>{toOrderLines(lines).map((l) => <li key={l.key}><span>{l.qty} × {l.name}{l.detail && <small>{l.detail}</small>}</span><b>{money(l.sum)}</b></li>)}</ul>

          {picked ? (
            <div className={css.coupon}>
              <p><b>{picked.code}</b> {problem ?? picked.name}</p>
              <button type="button" className={ui.link} onClick={() => pickCoupon("")}>Kuponu çıxar</button>
            </div>
          ) : (
            <form className={css.code} onSubmit={(e) => { e.preventDefault(); applyCode(); }} noValidate>
              <Field id="kupon" label="Kupon" value={code} onChange={(e) => { setCode(e.target.value); setCodeError(""); }} error={codeError} autoComplete="off" autoCapitalize="characters" />
              <button type="submit" className={ui.ghost}>Tətbiq et</button>
            </form>
          )}

          <Sums totals={totals} coupon={active?.code} />
          <button type="submit" form="sifaris" className={ui.btn}>Sifariş ver <span>{money(totals.total)}</span></button>
        </aside>
      </div>
    </div>
  );
}
