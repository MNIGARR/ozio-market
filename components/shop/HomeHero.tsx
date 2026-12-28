"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Icon } from "./ui";
import css from "./HomeHero.module.css";

type ObjectPart = { src: string; x: number; y: number; size: number; rotation?: number; front?: boolean };
const cut = (name: string) => `/konsept/cut/${name}.webp`;
const part = (src: string, x: number, y: number, size: number, rotation = 0, front = false): ObjectPart => ({ src, x, y, size, rotation, front });

const scenes = [
  {
    id: "ozio", label: "Kəşf et", title: "Hər şey OZİO-da", description: "Sevdiyin yeməklərdən gündəlik alış-verişə qədər. Bir ünvan, sonsuz seçim.", href: "/magazalar", action: "Alış-veriş et", alt: "/restoranlar", altAction: "Restoranlara bax",
    bg: "#9e003c", light: "#ef397b", ink: "#fff6eb", main: "/products/burger.webp",
    parts: [part(cut("galaxy-tab"), 76, 30, 36, 14), part(cut("portagal"), 22, 24, 23, -15), part(cut("kruassan"), 82, 72, 26, 24, true), part(cut("alma"), 16, 74, 21, -16, true), part(cut("coystik"), 90, 11, 23, 16), part("/bits/burger-3.webp", 42, 10, 18, 25)],
  },
  {
    id: "restoran", label: "Restoranlar", title: "Dadın yeni dünyası", description: "İsti pizza, sevimli burgerlər və dünya mətbəxinin ən dadlı seçimləri.", href: "/restoranlar", action: "Yemək sifariş et",
    bg: "#9c1419", light: "#f04a29", ink: "#fff4dc", main: "/products/pizza.webp",
    parts: [part("/bits/pizza-1.webp", 24, 18, 22, -20), part("/bits/pizza-2.webp", 86, 24, 24, 20), part("/bits/pizza-3.webp", 19, 75, 22, -15, true), part("/bits/pizza-5.webp", 72, 8, 22, 30), part("/bits/pizza-2.webp", 88, 76, 20, -24, true)],
  },
  {
    id: "market", label: "Market", title: "Təzəlik qapında", description: "Meyvə, tərəvəz, süd məhsulları və mətbəxin üçün lazım olan hər şey.", href: "/magazalar?nov=supermarket", action: "Marketə keç", alt: "/magazalar?nov=dukan", altAction: "Təzə ərzaqlar",
    bg: "#164926", light: "#559834", ink: "#faffdf", main: cut("pomidor"),
    parts: [part(cut("brokoli"), 76, 28, 40, 8), part(cut("limon"), 12, 29, 24, -22), part(cut("kok"), 84, 76, 27, 15, true), part(cut("nar"), 16, 75, 27, -14, true), part(cut("zeytun-yagi"), 40, 17, 15, -12), part(cut("alma"), 90, 13, 19, 15)],
  },
  {
    id: "shop", label: "E-ticarət", title: "İstədiyin hər şey", description: "Texnologiya, geyim, ev və hədiyyə seçimlərini rahatlıqla kəşf et.", href: "/magazalar", action: "Mağazalara bax",
    bg: "#352471", light: "#8862c7", ink: "#fff3ff", main: cut("galaxy-tab"),
    parts: [part(cut("qulaqliq"), 20, 37, 36, -18), part(cut("coystik"), 79, 72, 32, 14, true), part(cut("rubik"), 83, 20, 20, 19), part(cut("canta"), 17, 79, 28, -16, true), part(cut("basketbol"), 52, 10, 19, 13)],
  },
  {
    id: "courier", label: "Kuryer", title: "Yola çıxırıq!", description: "Bağlamanı göndər, kuryer çağır. Ünvanlar arasında çatdırılmanı OZİO ilə təşkil et.", href: "/kuryer", action: "Kuryer çağır",
    bg: "#123c67", light: "#347cb0", ink: "#f5fbff", main: "/konsept/esas/courier.webp",
    parts: [part(cut("canta"), 13, 27, 24, -18), part(cut("debilqe"), 86, 20, 28, 12), part(cut("rubik"), 86, 76, 17, 16, true)],
  },
];

const DURATION = 6500;
export default function HomeHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  const [engaged, setEngaged] = useState(false);
  const [hidden, setHidden] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const scene = scenes[index];
  const playing = !paused && !reduced && visible && !engaged && !hidden;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    const onVisibility = () => setHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .35), { threshold: [0, .35, 1] });
    if (stage.current) observer.observe(stage.current);
    return () => { media.removeEventListener("change", sync); document.removeEventListener("visibilitychange", onVisibility); observer.disconnect(); };
  }, []);

  const go = (to: number) => setIndex((to + scenes.length) % scenes.length);
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || paused || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", String((e.clientX - rect.left) / rect.width - .5));
    e.currentTarget.style.setProperty("--my", String((e.clientY - rect.top) / rect.height - .5));
  };

  return (
    <section ref={stage} className={css.hero} aria-label="OZİO xidmətləri" aria-roledescription="karusel"
      data-playing={playing || undefined} data-still={(paused || reduced || !visible || hidden) || undefined}
      style={{ "--bg": scene.bg, "--light": scene.light, "--ink": scene.ink, "--duration": `${DURATION}ms` } as CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={e => { e.currentTarget.style.setProperty("--mx", "0"); e.currentTarget.style.setProperty("--my", "0"); }}
      onPointerDown={e => { if (!(e.target as HTMLElement).closest("button, a")) swipe.current = { x: e.clientX, y: e.clientY }; }}
      onPointerUp={e => { const from = swipe.current; swipe.current = null; if (from && Math.abs(e.clientX - from.x) > 55 && Math.abs(e.clientX - from.x) > Math.abs(e.clientY - from.y) * 1.4) go(index + (e.clientX < from.x ? 1 : -1)); }}
      onPointerCancel={() => { swipe.current = null; }}
      onFocusCapture={() => setEngaged(true)}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setEngaged(false); }}
      onKeyDown={e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(index + (e.key === "ArrowRight" ? 1 : -1)); } }}
    >
      <div className={css.world} key={scene.id} aria-hidden="true">
        <div className={css.backlight} />
        <div className={css.ring} />
        <div className={css.visual}>
          <img className={css.main} data-scene={scene.id} src={scene.main} alt="" fetchPriority={index === 0 ? "high" : "auto"} draggable={false} />
          {scene.parts.map((p, n) => <div key={n} className={css.part} data-front={p.front || undefined}
            style={{ "--x": p.x + "%", "--y": p.y + "%", "--size": p.size + "%", "--rotation": (p.rotation ?? 0) + "deg", "--i": n } as CSSProperties}><img src={p.src} alt="" draggable={false} /></div>)}
        </div>
      </div>
      <div className={css.copy} key={scene.title}>
        <h1 className={css.title}>{scene.title}</h1>
        <p>{scene.description}</p>
        <div className={css.actions}>
          <Link prefetch={false} href={scene.href} className={css.primary}>{scene.action}<Icon name="right" /></Link>
          {scene.alt && <Link prefetch={false} href={scene.alt} className={css.secondary}>{scene.altAction}</Link>}
        </div>
      </div>
      <div className={css.controls}>
        <button type="button" className={css.pause} onClick={() => setPaused(v => !v)} disabled={reduced} aria-label={paused ? "Animasiyanı davam etdir" : "Animasiyanı dayandır"}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{paused || reduced ? <path d="M8 5l11 7-11 7z" /> : <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" />}</svg>
        </button>
        <div className={css.tabs} role="group" aria-label="Xidmət seçimi">
          {scenes.map((s, i) => <button type="button" key={s.id} aria-current={index === i ? "true" : undefined} onClick={() => go(i)}>
            {s.label}<span className={css.track}>{index === i && <i key={index} onAnimationEnd={() => go(index + 1)} />}</span>
          </button>)}
        </div>
      </div>
    </section>
  );
}
