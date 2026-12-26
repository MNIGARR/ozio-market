"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ozio } from "@/lib/site";
import HeroAddress from "./HeroAddress";
import { FarmScene, FoodScene, RideScene, ShopScene } from "./scenes";
import { Icon } from "./ui";
import css from "./Services.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

/** go olmayan lövhənin düyməsi ünvan pəncərəsini açır */
const services: { id: string; name: string; text: string; go?: { href: string; name: string }; Art: () => React.ReactNode }[] = [
  { id: "eticaret", name: "E-ticarət", text: "Geyim, elektronika, ev əşyaları və kosmetika bir yerdə.", go: { href: "/magazalar", name: "Alış-verişə başla" }, Art: ShopScene },
  { id: "restoran", name: "Restoranlar", text: "Sevdiyiniz kafelər, restoranlar və milli mətbəx. İsti yeməklər qapınızda.", go: { href: "/restoranlar", name: "Sifariş et" }, Art: FoodScene },
  { id: "orqanik", name: "Orqanik və təbii", text: "Təzə meyvə-tərəvəz, göyərti, pendir və bal.", go: { href: "/magazalar?nov=dukan", name: "Məhsullara bax" }, Art: FarmScene },
  { id: "catdirilma", name: "Sürətli çatdırılma", text: "Ünvanı yazın, kuryer yeməyi də, bazarlığı da qapınıza gətirsin.", Art: RideScene },
];
const N = services.length;

/** Dörd xidmət növbə ilə canlanır. Geniş ekranda seçilən lövhə açılır, qalanı yığılır; dar ekranda lövhələr yana sürüşür. */
export default function Services() {
  const [now, setNow] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const list = useRef<HTMLUListElement>(null);
  const settle = useRef(0);

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setInView(e.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.7] });
    seen.observe(list.current!);
    return () => { seen.disconnect(); clearTimeout(settle.current); };
  }, []);

  const show = (i: number) => {
    setNow(i);
    const el = list.current!;
    if (el.scrollWidth > el.clientWidth + 1) el.scrollTo({ left: (el.children[i] as HTMLElement).offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  // Barmaqla sürüşdürəndə dayandığı lövhə seçilir
  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      const el = list.current;
      if (el && el.scrollWidth > el.clientWidth + 1) setNow(Math.min(N - 1, Math.round(el.scrollLeft / (el.children[1] as HTMLElement).offsetLeft)));
    }, 120);
  };

  return (
    <section className={css.services} aria-label="OZİO xidmətləri" data-playing={(!paused && inView) || undefined}>
      <h1 className={shop.sr}>{`${ozio.name}: ${ozio.slogan}`}</h1>
      <ul ref={list} className={css.list} onScroll={onScroll}>
        {services.map(({ id, name, text, go, Art }, i) => (
          <li key={id} className={css.panel} data-service={id} data-on={i === now || undefined}>
            <Art />
            <button type="button" className={css.open} onClick={() => show(i)}>{name}</button>
            <div className={css.copy}>
              <h2>{name}</h2>
              <p>{text}</p>
              {go ? <Link href={go.href} className={`${ui.btn} ${css.go}`}>{go.name}<Icon name="right" /></Link> : <HeroAddress className={css.go} />}
            </div>
            {i === now && (
              <button type="button" className={css.timer} onClick={() => setPaused((v) => !v)} aria-label={paused ? "Animasiyanı davam etdir" : "Animasiyanı dayandır"}>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="19" /><circle key={now} cx="22" cy="22" r="19" pathLength="1" onAnimationEnd={() => show((now + 1) % N)} />
                  {paused ? <path d="M18 14.500l12 7.5-12 7.500z" /> : <path d="M16 15h4v14h-4zM24 15h4v14h-4z" />}
                </svg>
              </button>
            )}
          </li>
        ))}
      </ul>
      <div className={css.dots}>{services.map((s, i) => <button key={s.id} type="button" onClick={() => show(i)} aria-label={s.name} aria-current={i === now || undefined} />)}</div>
    </section>
  );
}
