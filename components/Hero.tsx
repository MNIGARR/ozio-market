"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { dishes } from "@/lib/dishes";
import { useCart } from "@/lib/cart";
import Particles from "./Particles";

const N = dishes.length;
const STEP = 360 / N;
const mod = (n: number) => ((n % N) + N) % N;

export default function Hero() {
  // turn sonsuz artıb-azalır ki, çarx həmişə ən qısa yolla fırlansın.
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [dragging, setDragging] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; id: number; dx: number; live: boolean } | null>(null);
  const { counts, total, change } = useCart();

  const index = mod(turn);
  const dish = dishes[index];
  const step = useCallback((by: number) => setTurn((t) => t + by), []);
  const goTo = (i: number) =>
    setTurn((t) => {
      let d = i - mod(t);
      if (d > N / 2) d -= N;
      if (d < -N / 2) d += N;
      return t + d;
    });

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    const el = hero.current!;
    const seen = new IntersectionObserver(([e]) => setInView(e.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.7] });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [inView, step]);

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as Element).closest("button, a")) return;
    drag.current = { x: e.clientX, id: e.pointerId, dx: 0, live: false };
  };
  const onMove = (e: PointerEvent) => {
    const el = hero.current!;
    const d = drag.current;
    if (d && d.id === e.pointerId) {
      d.dx = e.clientX - d.x;
      if (!d.live && Math.abs(d.dx) > 8) {
        d.live = true;
        el.setPointerCapture(e.pointerId);
        setDragging(true);
      }
      if (d.live) el.style.setProperty("--drag", `${(d.dx / el.clientWidth) * 46}deg`);
    } else if (e.pointerType === "mouse") {
      el.style.setProperty("--px", (e.clientX / el.clientWidth - 0.5).toFixed(3));
    }
  };
  const onUp = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    hero.current!.style.setProperty("--drag", "0deg");
    setDragging(false);
    if (d.live && e.type !== "pointercancel" && Math.abs(d.dx) > 55) step(d.dx < 0 ? 1 : -1);
  };

  const style = {
    "--turn": `${-turn * STEP}deg`,
    "--ink": dish.ink,
    "--ground": dish.ground,
    "--accent": dish.accent,
    "--on-accent": dish.onAccent,
    "--glow": dish.glow,
  } as CSSProperties;

  return (
    <section
      id="gun"
      ref={hero}
      className="hero"
      style={style}
      data-dragging={dragging || undefined}
      data-playing={(!paused && inView && !dragging) || undefined}
      aria-roledescription="karusel"
      aria-label="Günün yeməkləri"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {dishes.map((d, i) => (
        <div key={d.id} className="sky" data-on={i === index || undefined} style={{ background: d.sky }} />
      ))}
      <div className="glow" />
      {(["far", "mid"] as const).map((layer) =>
        dishes.map((d, i) => (
          <img key={d.id + layer} className={`land ${layer}`} data-on={i === index || undefined} data-warm={Math.abs(i - index) === 1 || Math.abs(i - index) === N - 1 || undefined} src={`/worlds/${d.id}-${layer}.webp`} alt="" draggable={false} fetchPriority={i ? "low" : "high"} />
        )),
      )}

      <div className="wheel" aria-hidden="true">
        <span className="orbit" />
        {dishes.map((d, i) => (
          <img key={d.id} className="plate" data-on={i === index || undefined} src={`/dishes/${d.id}.webp`} alt="" draggable={false} fetchPriority={i ? "low" : "high"} style={{ "--at": `${i * STEP}deg` } as CSSProperties} />
        ))}
      </div>

      {dishes.map((d, i) => (
        <img key={d.id} className="land near" data-on={i === index || undefined} data-warm={Math.abs(i - index) === 1 || Math.abs(i - index) === N - 1 || undefined} src={`/worlds/${d.id}-near.webp`} alt="" draggable={false} fetchPriority={i ? "low" : "high"} />
      ))}
      <div className="ground" />
      <Particles kind={dish.particles} running={inView} />

      <header className="top">
        <a href="#gun" className="brand">Dadistan</a>
        <nav aria-label="Əsas menyu">
          <a href="#gun">Yeməklər</a>
          <a href="#sufre">Süfrə</a>
          <a href="#destler">Dəstlər</a>
        </nav>
        <a href="#sufre" className="to-table">
          Süfrəm
          <span key={total} className="badge" aria-label={`${total} seçim`}>{total}</span>
        </a>
      </header>

      <div className="copy" key={dish.id} aria-live={paused ? "polite" : "off"}>
        <p className="where"><time>{dish.time}</time> {dish.place}</p>
        <h2 className={dish.name.includes(" ") ? "name long" : "name"}><span>{dish.name}</span></h2>
        <p className="about">{dish.text}</p>
        <div className="buy">
          <strong>{dish.price} ₼</strong>
          <button type="button" className="add" onClick={() => change(dish.id, 1)}>
            {counts[dish.id] ? `Süfrədə ${counts[dish.id]} qab, birini də qoy` : "Süfrəyə qoy"}
          </button>
        </div>
      </div>

      <div className="day">
        <h1>Səhərdən gecəyə beş yemək</h1>
        <div className="controls">
        <button type="button" className="play" onClick={() => step(-1)} aria-label="Əvvəlki yemək">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.6 5.4L8 12l6.6 6.6 1.8-1.8-4.8-4.8 4.8-4.8z" /></svg>
        </button>
        <button type="button" className="play" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Günü davam etdir" : "Günü saxla"}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{paused ? <path d="M8 5l11 7-11 7z" /> : <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" />}</svg>
        </button>
        <button type="button" className="play" onClick={() => step(1)} aria-label="Növbəti yemək">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.4 5.4L16 12l-6.6 6.6-1.8-1.8 4.8-4.8-4.8-4.8z" /></svg>
        </button>
        </div>
        <ol>
          {dishes.map((d, i) => (
            <li key={d.id}>
              <button type="button" onClick={() => goTo(i)} aria-current={i === index || undefined} aria-label={`${d.time}, ${d.name}`}>
                <span className="track">{i === index && <span key={turn} className="fill" onAnimationEnd={() => step(1)} />}</span>
                <span className="hour">{d.time}</span>
                <span className="label">{d.name}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
