"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ozio } from "@/lib/site";
import { FarmScene, FoodScene, RideScene, ShopScene } from "./scenes";
import { Icon } from "./ui";
import css from "./Services.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

const services: { id: string; name: string; text: string; go: { href: string; name: string }; Art: () => React.ReactNode }[] = [
  { id: "eticaret", name: "E-ticarət", text: "Geyim, elektronika, ev əşyaları və kosmetika bir yerdə.", go: { href: "/magazalar", name: "İndi alış-veriş et" }, Art: ShopScene },
  { id: "restoran", name: "Restoranlar", text: "Sevdiyiniz kafelər, restoranlar və milli mətbəx. İsti yeməklər qapınızda.", go: { href: "/restoranlar", name: "Sifariş et" }, Art: FoodScene },
  { id: "orqanik", name: "Orqanik və təbii", text: "Təzə meyvə-tərəvəz, göyərti, pendir və bal.", go: { href: "/magazalar?nov=dukan", name: "Təbiiliyi kəşf et" }, Art: FarmScene },
  { id: "catdirilma", name: "Sürətli çatdırılma", text: "Kuryer çağırın, bağlama göndərin. Ünvanlar arası sənəd və yük daşınması.", go: { href: "/kuryer", name: "Kuryer çağır" }, Art: RideScene },
];
const N = services.length;

/** Dörd xidmət növbə ilə canlanır. Geniş ekranda seçilən lövhə açılır, qalanı yığılır; dar ekranda lövhələr yana sürüşür. */
export default function Services() {
  const [now, setNow] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const list = useRef<HTMLUListElement>(null);
  const settle = useRef(0);
  // Kodun sürüşdürdüyü lövhə, -1: istifadəçi özü sürüşdürür
  const goal = useRef(-1);

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setInView(e.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.7] });
    seen.observe(list.current!);
    return () => { seen.disconnect(); clearTimeout(settle.current); };
  }, []);

  const show = (i: number) => {
    setNow(i);
    const el = list.current!;
    if (el.scrollWidth <= el.clientWidth + 1) return;
    const left = (el.children[i] as HTMLElement).offsetLeft;
    goal.current = Math.abs(el.scrollLeft - left) > 2 ? i : -1;
    el.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  // Barmaqla sürüşdürəndə dayandığı lövhə seçilir
  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      const el = list.current;
      if (!el || el.scrollWidth <= el.clientWidth + 1) return;
      const at = Math.min(N - 1, Math.round(el.scrollLeft / (el.children[1] as HTMLElement).offsetLeft));
      // Sürüşmə ləngiyibsə, hədəfə çatana qədər seçim dəyişmir
      if (goal.current >= 0 && at !== goal.current) return;
      goal.current = -1;
      setNow(at);
    }, 120);
  };

  return (
    <section className={css.services} aria-label="OZİO xidmətləri" data-playing={(!paused && inView) || undefined}>
      <h1 className={shop.sr}>{`${ozio.name}: ${ozio.slogan}`}</h1>
      <ul ref={list} className={css.list} onScroll={onScroll} onPointerDown={() => { goal.current = -1; }} onWheel={() => { goal.current = -1; }}>
        {services.map(({ id, name, text, go, Art }, i) => (
          <li key={id} className={css.panel} data-service={id} data-on={i === now || undefined}>
            <Art />
            <button type="button" className={css.open} onClick={() => show(i)}>{name}</button>
            <div className={css.copy}>
              <h2>{name}</h2>
              <p>{text}</p>
              <Link href={go.href} className={`${ui.btn} ${css.go}`}>{go.name}<Icon name="right" /></Link>
            </div>
            {i === now && (
              <button type="button" className={css.timer} onClick={() => setPaused((v) => !v)} aria-label={paused ? "Animasiyanı davam etdir" : "Animasiyanı dayandır"}>
                <span><i /></span><span><i onAnimationEnd={() => show((now + 1) % N)} /></span>
                <svg viewBox="0 0 44 44" aria-hidden="true">{paused ? <path d="M18 14.5l12 7.5-12 7.5z" /> : <path d="M16 15h4v14h-4zM24 15h4v14h-4z" />}</svg>
              </button>
            )}
          </li>
        ))}
      </ul>
      <div className={css.dots}>{services.map((s, i) => <button key={s.id} type="button" onClick={() => show(i)} aria-label={s.name} aria-current={i === now || undefined} />)}</div>
    </section>
  );
}
