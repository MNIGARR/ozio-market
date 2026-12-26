"use client";

import { useState } from "react";
import type { Kind } from "@/lib/catalog";
import { statusText, steps, type Order } from "@/lib/order";
import { DEMO, WHATSAPP_NUMBER, ozio } from "@/lib/site";
import { setStatus } from "@/lib/store";
import { Icon } from "./ui";
import css from "./Order.module.css";
import ui from "./ui.module.css";

type Props = { order: Pick<Order, "no" | "status">; kind: Kind | "kuryer" };

/** Mərhələlər və nümunə rejiminin izahı */
export function Progress({ order: { no, status }, kind, demo }: Props & { demo: string }) {
  if (status === "legv") return DEMO && <div className={css.demo}><p><b>Nümunə rejimi.</b> {demo}</p></div>;
  const at = steps.indexOf(status);
  const next = steps[at + 1];
  return (
    <>
      <ol className={`${ui.panel} ${css.steps}`}>
        {steps.map((s, i) => (
          <li key={s} data-done={i <= at || undefined} aria-current={i === at ? "step" : undefined}><i>{i <= at && <Icon name="check" />}</i>{statusText(s, kind)}</li>
        ))}
      </ol>
      {DEMO && (
        <div className={css.demo}>
          <p><b>Nümunə rejimi.</b> {demo}</p>
          {next && <button type="button" className={ui.ghost} onClick={() => setStatus(no, next)}>Statusu dəyiş: {statusText(next, kind)}</button>}
        </div>
      )}
    </>
  );
}

/** Sifarişin altındakı düymələr. text WhatsApp-a gedir, children təkrar sifariş düyməsidir. */
export function Actions({ order: { no, status }, text, children }: Omit<Props, "kind"> & { text: string; children: React.ReactNode }) {
  const [asking, setAsking] = useState(false);
  const fresh = status === "qebul";
  return (
    <>
      <div className={css.actions}>
        {WHATSAPP_NUMBER && fresh && <a className={ui.btn} href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">WhatsApp-la göndər</a>}
        {children}
        <a className={ui.ghost} href={`tel:${ozio.phone.replace(/ /g, "")}`}>Dəstəyə zəng et</a>
        {fresh && !asking && <button type="button" className={ui.link} onClick={() => setAsking(true)}>Sifarişi ləğv et</button>}
      </div>
      {fresh && asking && (
        <div className={css.ask} role="alert">
          <p>{no} ləğv edilsin?</p>
          <button type="button" className={ui.btn} onClick={() => { setStatus(no, "legv"); setAsking(false); }}>Bəli, ləğv et</button>
          <button type="button" className={ui.ghost} onClick={() => setAsking(false)}>Xeyr, qalsın</button>
        </div>
      )}
    </>
  );
}
