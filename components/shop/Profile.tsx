"use client";

import Link from "next/link";
import { useState } from "react";
import { addressText, phoneOf } from "@/lib/order";
import { pickAddress, removeAddress, saveContact, signOut, useStore } from "@/lib/store";
import { AuthPanel } from "./Auth";
import { useDialogs } from "./Frame";
import { Field } from "./ui";
import css from "./Profile.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

export default function Profile() {
  const { ready, name, phone, addresses, address, orders, parcels, accounts, user } = useStore();
  const { openAddress } = useDialogs();
  const [draft, setDraft] = useState<{ name: string; phone: string } | null>(null);
  const [state, setState] = useState<"" | "saved" | "bad">("");
  const account = accounts.find((a) => a.id === user);
  const now = draft ?? { name, phone };
  const edit = (part: Partial<typeof now>) => { setDraft({ ...now, ...part }); setState(""); };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const tel = phoneOf(now.phone);
    if (!tel) return setState("bad");
    saveContact(now.name.trim(), tel);
    setDraft(null);
    setState("saved");
  };
  return (
    <div className={shop.page}>
      <h1>Profil</h1>
      {ready && !account && <div className={css.join}><AuthPanel /></div>}
      {account && (
        <div className={css.who}>
          <p><b>{account.name || "Xoş gəldiniz!"}</b><small>{account.email || `${account.id} ilə daxil olmusunuz`}</small></p>
          <button type="button" className={ui.ghost} onClick={() => { signOut(); setDraft(null); setState(""); }}>Çıxış</button>
        </div>
      )}
      {account && (
        <div className={css.cols}>
          <section className={ui.panel}>
            <h2>Əlaqə məlumatım</h2>
            <form onSubmit={save} noValidate>
              <Field id="ad" label="Ad" value={now.name} onChange={(e) => edit({ name: e.target.value })} autoComplete="name" />
              <Field id="telefon" label="Telefon" type="tel" inputMode="tel" value={now.phone} onChange={(e) => edit({ phone: e.target.value })} error={state === "bad" ? "Nömrəni belə yazın: 050 123 45 67." : undefined} placeholder="050 123 45 67" autoComplete="tel" />
              <button type="submit" className={ui.btn}>Yadda saxla</button>
              <p role="status">{state === "saved" && "Yadda saxlandı."}</p>
            </form>
          </section>
          <section className={ui.panel}>
            <h2>Ünvanlarım</h2>
            {addresses.length ? (
              <ul className={css.places}>
                {addresses.map((a) => (
                  <li key={a.id}>
                    <p><b>{addressText(a)}</b>{a.note && <small>{a.note}</small>}</p>
                    <div>
                      {a.id === address ? <span>Seçilib</span> : <button type="button" className={ui.link} onClick={() => pickAddress(a.id)}>Seç</button>}
                      <button type="button" className={ui.link} onClick={() => openAddress(a.id)} aria-label={`${addressText(a)}: dəyiş`}>Dəyiş</button>
                      <button type="button" className={ui.link} onClick={() => removeAddress(a.id)} aria-label={`${addressText(a)}: sil`}>Sil</button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className={css.none}>Ünvan yoxdur. Bir dəfə yazın, növbəti sifarişlərdə hazır gəlsin.</p>}
            <button type="button" className={ui.ghost} onClick={() => openAddress("yeni")}>Ünvan əlavə et</button>
          </section>
          <section className={ui.panel}>
            <h2>Sifarişlərim</h2>
            <p className={css.none}>{orders.length + parcels.length ? `Cəmi ${orders.length + parcels.length} sifariş.` : "Hələ sifariş yoxdur."}</p>
            <Link href="/sifarisler" className={ui.ghost}>Sifarişlərə bax</Link>
          </section>
        </div>
      )}
    </div>
  );
}
