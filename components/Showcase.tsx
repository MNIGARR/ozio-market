"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { products } from "@/lib/products";
import { bits } from "@/lib/bits";
import { useCart } from "@/lib/cart";
import { WHATSAPP_NUMBER } from "@/lib/site";
import css from "./Showcase.module.css";

const N = products.length;

export default function Showcase() {
  // turn keçidlərin sayını göstərir.
  const [{ now, prev, dir, turn }, setSlide] = useState({ now: 0, prev: -1, dir: 1, turn: 0 });
  const stage = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const { counts, total, sum, change } = useCart();
  const item = products[now];

  const go = useCallback((to: number, dir: number) => {
    setSlide((s) => (to === s.now ? s : { now: to, prev: s.now, dir, turn: s.turn + 1 }));
  }, []);
  const step = useCallback((by: number) => {
    setSlide((s) => ({ now: (s.now + by + N) % N, prev: s.now, dir: by, turn: s.turn + 1 }));
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    // Şəkillər qabaqcadan açılır ki, ilk keçid də ilişməsin.
    for (const src of products.flatMap(({ id }) => [`/products/${id}.webp`, ...bits[id].map((b) => b.src)])) {
      const img = new Image();
      img.src = src;
      img.decode().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, step]);

  const showSheet = () => {
    sheet.current?.showModal();
    setOpen(true);
  };
  const order = () => {
    change(item.id, 1);
    showSheet();
  };
  const onUp = (e: PointerEvent) => {
    const from = swipe.current;
    swipe.current = null;
    if (!from) return;
    const dx = e.clientX - from.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - from.y) * 1.3) step(dx < 0 ? 1 : -1);
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    stage.current.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    stage.current.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  };

  const lines = products.filter((p) => counts[p.id]).map((p) => `${p.name}: ${counts[p.id]}`);
  const message = `Salam! Dadistandan sifariş vermək istəyirəm.\n${lines.join("\n")}\nCəmi: ${sum} ₼`;
  const under = products[prev] ?? item;

  return (
    <main
      ref={stage}
      className={css.stage}
      data-playing={(!paused && !open) || undefined}
      style={{ "--bg": item.bg, "--light": item.light, "--ink": item.ink, "--dir": dir, "--from": now - 2, "--under": under.bg } as CSSProperties}
      onPointerDown={(e) => { if (!(e.target as Element).closest("button, a, dialog")) swipe.current = { x: e.clientX, y: e.clientY }; }}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={() => { swipe.current = null; }}
    >
      <div key={`flood${turn}`} className={css.flood} data-first={!turn || undefined}></div>

      <header className={css.top}>
        <p className={css.brand}>Dadistan</p>
        <button type="button" className={css.basket} onClick={showSheet}>
          Səbət <span key={total}>{total}</span>
        </button>
      </header>

      {products.map((p, i) => (
        <div key={p.id} className={css.product} data-state={i === now ? "on" : i === prev ? "out" : undefined} aria-hidden={i !== now || undefined}>
          <img src={`/products/${p.id}.webp`} alt={p.name} draggable={false} fetchPriority={i ? "low" : "high"} />
        </div>
      ))}

      {products.map((p, i) => (i === now || i === prev) && (
        <div key={p.id} className={css.bits} data-state={i === now ? "on" : "out"} aria-hidden="true">
          {bits[p.id].map((b, k) => (
            <span
              key={k}
              className={css.bit}
              data-front={b.front || undefined}
              style={{ "--x": b.x, "--y": b.y, "--sx": b.mx, "--sy": b.my, "--size": b.size, "--depth": b.depth, "--turn": `${b.turn}deg`, "--k": k, "--ax": Math.cos(k * 2.4).toFixed(2), "--ay": Math.sin(k * 2.4 + 1).toFixed(2), aspectRatio: b.ratio } as CSSProperties}
            >
              <span><img src={b.src} alt="" draggable={false} /></span>
            </span>
          ))}
        </div>
      ))}

      <section key={item.id} className={css.copy} aria-live={paused ? "polite" : "off"}>
        <h1 className={item.name.includes(" ") ? css.long : undefined} aria-label={item.name}>
          {item.name.split(" ").map((word, w) => (
            <span key={word} className={css.word} aria-hidden="true">
              {[...word].map((letter, l) => <b key={l} style={{ "--i": l + w * 3 } as CSSProperties}>{letter}</b>)}
            </span>
          ))}
        </h1>
        <p className={css.text}>{item.text}</p>
        <div className={css.buy}>
          <strong>{item.price} ₼</strong>
          <button type="button" onClick={order}>Sifariş et</button>
        </div>
      </section>

      <nav className={css.picker} data-beat={turn ? (turn % 2 ? "a" : "b") : undefined} aria-label="Məhsul seçimi">
        <button type="button" className={css.round} onClick={() => setPaused((v) => !v)} aria-label={paused ? "Avtomatik keçidi başlat" : "Avtomatik keçidi saxla"}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{paused ? <path d="M8 5l11 7-11 7z" /> : <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" />}</svg>
        </button>
        <ul>
          {products.map((p, i) => (
            <li key={p.id}>
              <button type="button" onClick={() => go(i, i > now ? 1 : -1)} aria-current={i === now || undefined}>
                <img src={`/products/${p.id}-small.webp`} alt="" draggable={false} />
                <span>{p.short}</span>
                <i>{i === now && <em key={turn} onAnimationEnd={() => step(1)} />}</i>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <dialog ref={sheet} className={css.sheet} aria-labelledby="sebet" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget) sheet.current?.close(); }}>
        <div>
          <header>
            <h2 id="sebet">Səbətiniz</h2>
            <button type="button" className={css.round} onClick={() => sheet.current?.close()} aria-label="Səbəti bağla">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 5L12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6 10.6 12 5 6.4z" /></svg>
            </button>
          </header>
          <ul>
            {products.map((p) => {
              const n = counts[p.id] ?? 0;
              return (
                <li key={p.id} data-on={n > 0 || undefined}>
                  <img src={`/products/${p.id}-small.webp`} alt="" />
                  <p><b>{p.name}</b> {p.price} ₼</p>
                  <div>
                    <button type="button" disabled={!n} onClick={() => change(p.id, -1)} aria-label={`${p.name}: birini götür`}>−</button>
                    <output>{n}</output>
                    <button type="button" onClick={() => change(p.id, 1)} aria-label={`${p.name}: birini əlavə et`}>+</button>
                  </div>
                </li>
              );
            })}
          </ul>
          {total ? (
            <footer>
              <p>Cəmi <strong>{sum} ₼</strong></p>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">WhatsApp ilə göndər</a>
            </footer>
          ) : (
            <p>Səbət boşdur. Yuxarıdan bir şey seçin.</p>
          )}
        </div>
      </dialog>
    </main>
  );
}
