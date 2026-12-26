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
  store: "M4 4h16l1.5 5.5a2.8 2.8 0 0 1-2 3V20h-15v-7.500a2.800 2.800 0 0 1-2-3zm2.500 9v5h6v-5z",
  receipt: "M5 2l2 1.500L9.300 2 12 3.500 14.700 2 17 3.500 19 2v20l-2-1.500-2.300 1.500-2.700-1.500L9.300 22 7 20.500 5 22zm3 6v2h8V8zm0 4.500v2h8v-2z",
  user: "M12 2.500a4.800 4.800 0 1 1 0 9.600 4.800 4.800 0 0 1 0-9.600zM3.500 21.500c0-4.600 3.600-7.600 8.500-7.600s8.500 3 8.500 7.600z",
  star: "M12 2.600l2.900 6 6.600.900-4.800 4.600 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500L2.500 9.500l6.600-.900z",
  left: "M15 4.500L7.500 12l7.500 7.500 1.500-1.500-6-6 6-6z",
  right: "M9 4.500L16.500 12 9 19.500 7.500 18l6-6-6-6z",
  moon: "M20.6 14.6A8.8 8.8 0 0 1 9.4 3.400 8.800 8.800 0 1 0 20.600 14.600z",
  sun: "M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM11 1.500h2v3.200h-2zM11 19.300h2v3.200h-2zM1.500 11h3.200v2H1.500zM19.300 11h3.200v2h-3.200zM5.300 3.900l2.200 2.200-1.400 1.400-2.200-2.200zM17.900 16.500l2.200 2.200-1.400 1.400-2.200-2.200zM18.700 3.900l1.400 1.400-2.200 2.200-1.400-1.400zM6.100 16.500l1.400 1.400-2.200 2.200-1.400-1.400z",
  check: "M9.500 18.500L3.500 12.500l1.700-1.700 4.300 4.300 9.300-9.300 1.700 1.700z",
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
export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = box.current!;
    if (!el.open) el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog ref={box} className={css.dialog} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={css.sheet}>
        <button type="button" className={css.close} onClick={onClose} aria-label="Bağla"><Icon name="close" /></button>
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
