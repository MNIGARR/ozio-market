"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { emailOf, phoneOf } from "@/lib/order";
import { DEMO } from "@/lib/site";
import { hasAccount, signIn, signUp, useStore } from "@/lib/store";
import { Dialog, Field } from "./ui";
import css from "./Auth.module.css";
import ui from "./ui.module.css";

/** Markaların öz nişanları. fill yoxdursa, düymənin yazı rəngi götürülür. */
const services = [
  {
    name: "Google", box: "0 0 48 48", parts: [
      { fill: "#EA4335", d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" },
      { fill: "#4285F4", d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" },
      { fill: "#FBBC05", d: "M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" },
      { fill: "#34A853", d: "M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" },
    ],
  },
  { name: "Apple", box: "0 0 24 24", parts: [{ fill: undefined, d: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" }] },
  { name: "Facebook", box: "0 0 24 24", parts: [{ fill: undefined, d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" }] },
] as const;

type Mode = "Daxil ol" | "Qeydiyyat";

/** Giriş və qeydiyyat. Pəncərədə də, hesabsız açılan profil səhifəsində də eynidir. */
export function AuthPanel({ onDone }: { onDone?: () => void }) {
  const id = useId();
  const saved = useStore();
  const form = useRef<HTMLFormElement>(null);
  const [mode, setMode] = useState<Mode>("Daxil ol");
  const [email, setEmail] = useState("");
  // null: istifadəçi hələ toxunmayıb, sifarişdə yazdığı məlumat görünür
  const [name, setName] = useState<string | null>(null);
  const [phone, setPhone] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  const theName = name ?? saved.name;
  const thePhone = phone ?? saved.phone;
  const joining = mode === "Qeydiyyat";

  const turn = (next: Mode, why = "") => { setMode(next); setNote(why); setErrors({}); };
  const focus = (part: string) => form.current?.querySelector<HTMLElement>(`[name="${part}"]`)?.focus();
  const clear = (part: string) => setErrors(({ [part]: _, ...rest }) => rest);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const mail = emailOf(email);
    const tel = phoneOf(thePhone);
    const bad: Record<string, string> = {};
    if (!mail) bad.email = "E-poçtu belə yazın: ad@mail.az.";
    if (joining && theName.trim().length < 2) bad.name = "Adınızı yazın.";
    if (joining && !tel) bad.tel = "Nömrəni belə yazın: 050 123 45 67.";
    if (mail && joining && hasAccount(mail)) return turn("Daxil ol", "Bu e-poçtla hesab artıq var. Daxil olun.");
    setErrors(bad);
    if (Object.keys(bad).length) return focus(Object.keys(bad)[0]);
    if (joining) signUp({ email: mail!, name: theName.trim(), phone: tel! });
    else if (hasAccount(mail!)) signIn(mail!);
    else return turn("Qeydiyyat", "Bu e-poçtla hesab yoxdur. Ad və telefonu yazın, hesab açaq.");
    onDone?.();
  };

  return (
    <div className={css.box}>
      <h2>{mode}</h2>
      <div className={css.services}>
        {services.map((s) => (
          <button key={s.name} type="button" data-by={s.name} onClick={() => { signIn(s.name); onDone?.(); }}>
            <svg viewBox={s.box} aria-hidden="true">{s.parts.map((p) => <path key={p.d} fill={p.fill ?? "currentColor"} d={p.d} />)}</svg>
            <span>{s.name} ilə davam et</span>
          </button>
        ))}
      </div>
      <p className={css.or}><span>yaxud e-poçt ilə davam et</span></p>
      <form ref={form} className={css.form} onSubmit={send} noValidate>
        <p className={css.note} role="status">{note}</p>
        <Field id={`${id}e`} name="email" label="E-poçtunuzu daxil edin" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); clear("email"); }} error={errors.email} />
        {joining && (
          <>
            <Field id={`${id}a`} name="name" label="Ad" autoFocus={Boolean(note)} autoComplete="name" value={theName} onChange={(e) => { setName(e.target.value); clear("name"); }} error={errors.name} />
            <Field id={`${id}t`} name="tel" label="Telefon" type="tel" inputMode="tel" autoComplete="tel" placeholder="050 123 45 67" value={thePhone} onChange={(e) => { setPhone(e.target.value); clear("tel"); }} error={errors.tel} />
          </>
        )}
        <p className={css.other}>
          {joining ? "Hesabınız var?" : "Hesabınız yoxdur?"}{" "}
          <button type="button" className={ui.link} onClick={() => turn(joining ? "Daxil ol" : "Qeydiyyat")}>{joining ? "Daxil ol" : "Qeydiyyat"}</button>
        </p>
        <button type="submit" className={ui.btn}>{joining ? "Qeydiyyatdan keç" : "Davam et"}</button>
      </form>
      {DEMO && <p className={css.demo}>Təqdimat nümunəsidir: məktub göndərilmir, hesab yalnız bu brauzerdə saxlanır.</p>}
    </div>
  );
}

export default function AuthDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  return (
    <Dialog title="Daxil ol və ya qeydiyyatdan keç" onClose={onClose} narrow>
      <AuthPanel onDone={() => { onClose(); router.push("/profil"); }} />
    </Dialog>
  );
}
