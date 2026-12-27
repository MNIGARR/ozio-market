"use client";

import { useEffect, useRef } from "react";
import css from "./ui.module.css";

const paths = {
  pin: "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z",
  search: "M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.3-1.4 1.4-4.3-4.3A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z",
  bag: "M8 8V7a4 4 0 0 1 8 0v1h4l-1.2 13H5.2L4 8zm2 0h4V7a2 2 0 0 0-4 0z",
  close: "M6.4 5L12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6 10.6 12 5 6.4z",
  home: "M12 3l9 8h-2.5v9H14v-6h-4v6H5.5v-9H3z",
  fork: "M7 2v7H6V2H4.5v7H3.6V2H2v8a3 3 0 0 0 2.4 2.9V22h2.2v-9.1A3 3 0 0 0 9 10V2zm11 0c-2.8 1-4 4-4 7.5V14h2.6v8H19V2z",
  store: "M4 4h16l1.5 5.5a2.8 2.8 0 0 1-2 3V20h-15v-7.5a2.8 2.8 0 0 1-2-3zm2.5 9v5h6v-5z",
  receipt: "M5 2l2 1.5L9.3 2 12 3.5 14.7 2 17 3.5 19 2v20l-2-1.5-2.3 1.5-2.7-1.5L9.3 22 7 20.5 5 22zm3 6v2h8V8zm0 4.5v2h8v-2z",
  user: "M12 2.5a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6zM3.5 21.5c0-4.6 3.6-7.6 8.5-7.6s8.5 3 8.5 7.6z",
  star: "M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z",
  left: "M15 4.5L7.5 12l7.5 7.5 1.5-1.5-6-6 6-6z",
  right: "M9 4.5L16.5 12 9 19.5 7.5 18l6-6-6-6z",
  moon: "M20.6 14.6A8.8 8.8 0 0 1 9.4 3.4 8.8 8.8 0 1 0 20.6 14.6z",
  sun: "M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM11 1.5h2v3.2h-2zM11 19.3h2v3.2h-2zM1.5 11h3.2v2H1.5zM19.3 11h3.2v2h-3.2zM5.3 3.9l2.2 2.2-1.4 1.4-2.2-2.2zM17.9 16.5l2.2 2.2-1.4 1.4-2.2-2.2zM18.7 3.9l1.4 1.4-2.2 2.2-1.4-1.4zM6.1 16.5l1.4 1.4-2.2 2.2-1.4-1.4z",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM11 6.5h2v5l3.6 2.1-1 1.7L11 12.6z",
  truck: "M1.5 5h13v3.5h4L22.5 13v4.5h-1.6a2.9 2.9 0 0 1-5.8 0H9.9a2.9 2.9 0 0 1-5.8 0H1.5zm13 5.5v3h5.5l-2.5-3zM7 15.9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm11 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z",
  percent: "M7 3.5a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zm10 6.8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM17 3.5h2.7L7 20.5H4.3z",
  ticket: "M3 5h18v4.7a2.4 2.4 0 0 0 0 4.6V19H3v-4.7a2.4 2.4 0 0 0 0-4.6zm11 2.2v2.2h1.8V7.2zm0 3.7v2.2h1.8v-2.2zm0 3.7v2.2h1.8v-2.2z",
  gift: "M12 6.2C11 3.7 9.7 2.5 8 2.5a2.7 2.7 0 0 0-2.3 4H3V11h8V6.5h2V11h8V6.5h-2.7a2.7 2.7 0 0 0-2.3-4c-1.7 0-3 1.2-4 3.7zM4 12.8h7v8.2H4zm9 0h7v8.2h-7z",
  letter: "M3 5h18v1.6l-9 6.2-9-6.2zM3 9.1l9 6.2 9-6.2V19H3z",
  box: "M3 4h18v4H3zM4 9.8h16V20H4zm5 2v2h6v-2z",
  swap: "M7 4L2.5 8.5 7 13V9.6h13V7.4H7zM17 11l4.5 4.5L17 20v-3.4H4v-2.2h13z",
  lock: "M12 2a5 5 0 0 0-5 5v3H5v12h14V10h-2V7a5 5 0 0 0-5-5zm0 2.2A2.8 2.8 0 0 1 14.8 7v3H9.2V7A2.8 2.8 0 0 1 12 4.2zm0 9.3a1.7 1.7 0 0 1 .9 3.1v2h-1.8v-2a1.7 1.7 0 0 1 .9-3.1z",
  check: "M9.5 18.5L3.5 12.5l1.7-1.7 4.3 4.3 9.3-9.3 1.7 1.7z",
};
export const Icon = ({ name }: { name: keyof typeof paths }) => (
  <svg className={css.icon} viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>
);

export function Stepper({ name, qty, onChange, min = 0 }: { name: string; qty: number; onChange: (qty: number) => void; min?: number }) {
  return (
    <div className={css.stepper}>
      <button type="button" onClick={() => onChange(qty - 1)} disabled={qty <= min} aria-label={`${name}: birini götür`}>−</button>
      <output aria-label={`${name}: say`}>{qty}</output>
      <button type="button" onClick={() => onChange(qty + 1)} aria-label={`${name}: birini əlavə et`}>+</button>
    </div>
  );
}

/** Brauzerin öz <dialog>-u: Esc, fokus və arxa fon hazır gəlir. */
export function Dialog({ title, onClose, children, narrow }: { title: string; onClose: () => void; children: React.ReactNode; narrow?: boolean }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = box.current!;
    if (!el.open) el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog ref={box} className={css.dialog} data-narrow={narrow} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={css.sheet}>
        <button type="button" className={`${css.round} ${css.close}`} onClick={onClose} aria-label="Bağla"><Icon name="close" /></button>
        {children}
      </div>
    </dialog>
  );
}

type FieldProps = { label: string; error?: string; hint?: string } & React.ComponentProps<"input">;
export function Field({ label, error, hint, id, ...input }: FieldProps) {
  return (
    <div className={css.field}>
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-invalid={error ? true : undefined} aria-describedby={error || hint ? `${id}-izah` : undefined} {...input} />
      {(error || hint) && <small id={`${id}-izah`} data-error={error ? "" : undefined}>{error || hint}</small>}
    </div>
  );
}

/** Açılıb-bağlanan filtr. Radios ilə eyni görünür. */
export const Toggle = ({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) => (
  <label className={css.toggle}><input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} /><span>{label}</span></label>
);

export function Radios({ legend, name, options, value, onChange }: { legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className={css.radios}>
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={o}><input type="radio" name={name} checked={value === o} onChange={() => onChange(o)} /><span>{o}</span></label>
      ))}
    </fieldset>
  );
}
