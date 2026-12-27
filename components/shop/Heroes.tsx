"use client";

import Link from "next/link";
import { useState } from "react";
import { DAYS, EVERY, chestOf, daysLeft, heroOf, heroes, poolOf, stateOf, type Hero, type Size } from "@/lib/heroes";
import { DEMO } from "@/lib/site";
import { activateCard, addDemoOrders, deliveredOf, resetHeroes, useNow, useStore } from "@/lib/store";
import ChestDialog, { ChestArt, usageText } from "./Chest";
import { Face } from "./HeroCard";
import { Dialog } from "./ui";
import css from "./Heroes.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

const chestName = { small: "Sandıq", big: "Böyük sandıq" };
const groups: { size: Size; title: string; text: string }[] = [
  { size: "small", title: "Qəhrəmanlar", text: `Hər ${EVERY.small} çatdırılan sifarişə bir sandıq. Kart ${DAYS.small} gün işləyir.` },
  { size: "big", title: "Böyük qəhrəmanlar", text: `Hər ${EVERY.big} çatdırılan sifarişə bir böyük sandıq. Kart ${DAYS.big} gün işləyir.` },
];

function useChest(size: Size) {
  const { heroes: mine, orders } = useStore();
  const now = useNow();
  return { ...chestOf(size, mine, deliveredOf(orders)), empty: !poolOf(size, mine, now).length };
}

function Steps({ size, done }: { size: Size; done: number }) {
  return (
    <span className={css.meter} role="img" aria-label={`${EVERY[size]} sifarişdən ${done}`}>
      {size === "small" ? Array.from({ length: EVERY.small }, (_, i) => <i key={i} data-on={i < done || undefined} />) : <i style={{ "--part": `${(done / EVERY.big) * 100}%` } as React.CSSProperties} data-bar="" />}
    </span>
  );
}

function ChestPanel({ size, onOpen }: { size: Size; onOpen: () => void }) {
  const { ready, done, left, empty } = useChest(size);
  return (
    <section className={`${ui.panel} ${css.box}`} data-ready={(ready > 0 && !empty) || undefined}>
      <ChestArt size={size} />
      <div>
        <h2>{chestName[size]}{ready > 1 && ` × ${ready}`}</h2>
        <p>{ready ? (empty ? "Bütün kartlar sizdədir. Birinin müddəti bitəndən sonra sandığı aça bilərsiniz." : "Hazırdır, içində bir qəhrəman var.") : `${left} sifariş qalıb.`}</p>
        <Steps size={size} done={done} />
        <button type="button" className={ui.btn} disabled={!ready || empty} onClick={onOpen}>Sandığı aç</button>
      </div>
    </section>
  );
}

/** Sifariş səhifəsində: növbəti sandığa nə qədər qalıb */
export function ChestBar() {
  const small = useChest("small");
  const big = useChest("big");
  const ready = (small.ready && !small.empty) || (big.ready && !big.empty);
  return (
    <div className={css.strip}>
      <ChestArt size={big.ready && !big.empty ? "big" : "small"} />
      <p><b>{ready ? "Sandığınız hazırdır!" : `Sandığa ${small.left} sifariş qalıb`}</b><span>{ready ? "Açın, qəhrəman kartınızı götürün." : "Sifariş çatdırılanda sayılır."}</span></p>
      <Link href="/qehremanlar" className={ready ? ui.btn : ui.ghost}>{ready ? "Sandığı aç" : "Qəhrəmanlara bax"}</Link>
    </div>
  );
}

function HeroDialog({ hero: h, onClose }: { hero: Hero; onClose: () => void }) {
  const { heroes: mine } = useStore();
  const now = useNow();
  const card = mine.cards.find((c) => c.id === h.id);
  const state = stateOf(card, now);
  return (
    <Dialog title={h.name} onClose={onClose} narrow>
      <div className={css.detail}>
        <Face hero={h} state={state} />
        <h2>{h.name}</h2>
        <p>{usageText(h)}</p>
        {state === "locked" && <p className={css.note}>Kart hələ sizdə deyil. {h.size === "big" ? "Böyük sandıqdan" : "Sandıqdan"} çıxa bilər.</p>}
        {state === "ready" && <><button type="button" className={ui.btn} onClick={() => activateCard(h.id)}>Aktivləşdir</button><small>{DAYS[h.size]} günlük müddət düyməyə basan kimi başlayır.</small></>}
        {state === "active" && <p className={css.note} role="status"><b>Aktivdir, {daysLeft(card!, now)} gün qalıb.</b> Endirim səbətdə özü hesablanır.</p>}
        {state === "used" && <p className={css.note}>Müddəti bitib. Bütün kartları yığandan sonra yenidən çıxa bilər.</p>}
      </div>
    </Dialog>
  );
}

export default function Heroes() {
  const { ready, heroes: mine, orders } = useStore();
  const now = useNow();
  const [chest, setChest] = useState<Size | null>(null);
  const [shown, setShown] = useState<Hero | null>(null);
  const cardOf = (h: Hero) => mine.cards.find((c) => c.id === h.id);
  const active = mine.cards.filter((c) => stateOf(c, now) === "active");
  const label = { locked: "bağlıdır", ready: "aktivləşdirmək olar", active: "aktivdir", used: "müddəti bitib" };

  return (
    <div className={shop.page}>
      <header className={css.head}>
        <div>
          <h1>OZİO Plus Qəhrəmanları</h1>
          <p>Alış-veriş et, qəhrəmanlarını topla!</p>
        </div>
        <p className={css.crew} aria-hidden="true">{["bot", "hero", "girl", "dog"].map((id) => <img key={id} src={`/heroes/${id}.webp`} alt="" />)}</p>
      </header>

      {ready && (
        <>
          <div className={css.boxes}>
            <ChestPanel size="small" onOpen={() => setChest("small")} />
            <ChestPanel size="big" onOpen={() => setChest("big")} />
          </div>
          {DEMO && (
            <div className={css.demo}>
              <p><b>Nümunə rejimi.</b> Sayılan sifariş: {deliveredOf(orders) + mine.extra}. Sifariş vermədən sandıqları göstərə bilərsiniz.</p>
              <button type="button" className={ui.ghost} onClick={() => addDemoOrders(5)}>5 sifariş əlavə et</button>
              <button type="button" className={ui.link} onClick={resetHeroes}>Kolleksiyanı sıfırla</button>
            </div>
          )}
          {active.length > 0 && (
            <section>
              <div className={shop.title}><h2>Aktiv güclər</h2></div>
              <ul className={css.active}>
                {active.map((c) => { const h = heroOf(c.id)!; return <li key={c.id}><img src={`/heroes/${h.id}.webp`} alt="" /><p><b>{h.name}</b>{usageText(h)}<span>{daysLeft(c, now)} gün qalıb</span></p></li>; })}
              </ul>
            </section>
          )}
        </>
      )}

      {groups.map((g) => {
        const all = heroes.filter((h) => h.size === g.size);
        return (
          <section key={g.size}>
            <div className={shop.title}>
              <h2>{g.title}</h2>
              <p className={css.count}><b>{all.filter(cardOf).length}</b> / {all.length} yığılıb</p>
            </div>
            <p className={css.lead}>{g.text}</p>
            <ul className={css.grid} data-size={g.size}>
              {all.map((h) => {
                const state = stateOf(cardOf(h), now);
                return (
                  <li key={h.id}>
                    <button type="button" onClick={() => setShown(h)} aria-label={`${h.name}, ${h.what}, ${label[state]}`}>
                      <Face hero={h} state={state} />
                      <span className={css.what}>{h.what}</span>
                      {state !== "locked" && <span className={css.state} data-state={state}>{state === "active" ? `Aktiv, ${daysLeft(cardOf(h)!, now)} gün` : state === "ready" ? "Aktivləşdir" : "Müddəti bitib"}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <p className={shop.more}>Bir məhsula bir kartın endirimi düşür: ən böyüyü. Kupon da işləyir. Spirtli içkilərə endirim yoxdur.</p>

      {chest && <ChestDialog size={chest} onClose={() => setChest(null)} />}
      {shown && <HeroDialog hero={shown} onClose={() => setShown(null)} />}
    </div>
  );
}
