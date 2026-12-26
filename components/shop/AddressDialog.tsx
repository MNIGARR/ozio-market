"use client";

import { useState } from "react";
import { addressText, type Address } from "@/lib/order";
import { pickAddress, saveAddress, useStore } from "@/lib/store";
import { Dialog, Field } from "./ui";
import css from "./AddressDialog.module.css";
import ui from "./ui.module.css";

const blank = { street: "", flat: "", entrance: "", note: "" };

export function AddressForm({ start, onDone, onCancel }: { start?: Address; onDone: () => void; onCancel?: () => void }) {
  const [a, setA] = useState<Omit<Address, "id"> & { id?: string }>(start ?? blank);
  const [error, setError] = useState("");
  const put = (key: keyof typeof blank) => (e: { target: { value: string } }) => setA({ ...a, [key]: e.target.value });
  const save = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const street = a.street.trim();
    if (street.length < 4) {
      setError("Küçəni və binanı yazın, məsələn: Nizami küçəsi 12.");
      e.currentTarget.querySelector("input")?.focus();
      return;
    }
    saveAddress({ ...a, street, flat: a.flat.trim(), entrance: a.entrance.trim(), note: a.note.trim() });
    onDone();
  };
  return (
    <form className={css.form} onSubmit={save} noValidate>
      <Field id="unvan-kuce" label="Küçə və bina" value={a.street} onChange={put("street")} error={error} placeholder="Nizami küçəsi 12" autoComplete="address-line1" />
      <div className={ui.pair}>
        <Field id="unvan-menzil" label="Mənzil" value={a.flat} onChange={put("flat")} />
        <Field id="unvan-giris" label="Giriş və mərtəbə" value={a.entrance} onChange={put("entrance")} />
      </div>
      <Field id="unvan-qeyd" label="Kuryer üçün qeyd" value={a.note} onChange={put("note")} hint="Domofon kodu, dayanacaq, nişangah" />
      <div className={css.actions}>
        <button type="submit" className={ui.btn}>Ünvanı yadda saxla</button>
        {onCancel && <button type="button" className={ui.ghost} onClick={onCancel}>Geri</button>}
      </div>
    </form>
  );
}

export default function AddressDialog({ edit, onClose }: { edit?: string; onClose: () => void }) {
  const { addresses, address } = useStore();
  const [adding, setAdding] = useState(!addresses.length);
  const old = addresses.find((a) => a.id === edit);
  const form = Boolean(old) || edit === "yeni" || adding;
  const title = old ? "Ünvanı dəyiş" : form ? "Yeni ünvan" : "Hara çatdıraq?";
  return (
    <Dialog title={title} onClose={onClose}>
      <div className={css.box}>
        <h2>{title}</h2>
        {form ? (
          <AddressForm start={old} onDone={onClose} onCancel={!edit && addresses.length ? () => setAdding(false) : undefined} />
        ) : (
          <>
            <ul className={css.list}>
              {addresses.map((a) => (
                <li key={a.id}>
                  <button type="button" aria-pressed={a.id === address} onClick={() => { pickAddress(a.id); onClose(); }}>
                    {addressText(a)}{a.note && <small>{a.note}</small>}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className={ui.ghost} onClick={() => setAdding(true)}>Başqa ünvan əlavə et</button>
          </>
        )}
      </div>
    </Dialog>
  );
}
