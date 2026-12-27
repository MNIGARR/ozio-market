"use client";

import { useEffect, useRef, useState } from "react";
import { extend, newRide, PRIZE, step, STEP, type Pedals, type Ride } from "@/lib/hill";
import { saveFarthest, useStore } from "@/lib/store";
import { paint, puff, type View } from "./hillArt";
import { Rider } from "./scenes";
import { Icon } from "./ui";
import css from "./Game.module.css";
import shop from "./Shop.module.css";
import ui from "./ui.module.css";

const keys: Record<string, keyof Pedals> = { ArrowRight: "gas", KeyD: "gas", ArrowLeft: "brake", KeyA: "brake" };
/** Ekrana eyni vaxtda ən çoxu bu qədər məhsul və yanacaq qabı düşür */
const GOODS = 18, CANS = 2;
const ends = { yixildi: "Kuryer yıxıldı", yanacaq: "Yanacaq bitdi", "": "" };

const Can = () => (
  <svg viewBox="0 0 46 46" fill="none" stroke="#231942" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M11 13V7Q11 4 14 4H25Q28 4 28 7V13" strokeWidth="4" /><path d="M31 12L37 5 42 9 38 16Z" fill="#ffd23f" />
    <path d="M9 12H33L40 19V38Q40 42 36 42H9Q5 42 5 38V16Q5 12 9 12Z" fill="#ff3d3d" /><path d="M14 20L31 35M31 20L14 35" stroke="#fff" strokeWidth="4" />
  </svg>
);
const Pedal = ({ wide }: { wide?: boolean }) => (
  <svg viewBox="0 0 60 60" fill="none" stroke="#231942" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {wide ? <><rect x="4" y="12" width="52" height="38" rx="8" fill="#c9d0e6" /><rect x="10" y="18" width="40" height="26" rx="4" fill="#3d3568" /><path d="M18 24V38M26 24V38M34 24V38M42 24V38" stroke="#8d95b8" /></>
      : <><rect x="13" y="2" width="34" height="56" rx="8" fill="#c9d0e6" /><rect x="19" y="8" width="22" height="44" rx="4" fill="#3d3568" /><path d="M24 16H36M24 24H36M24 32H36M24 40H36" stroke="#8d95b8" /></>}
  </svg>
);

/** Sifarişi gözləyənlər üçün: kuryer skuterlə təpələri aşır. goods: nə yığılır, images: onların şəkli, yoxdursa nişan görünür. */
export default function Game({ goods, images, icon }: { goods: string; images: string[]; icon: React.ComponentProps<typeof Icon>["name"] }) {
  const { farthest } = useStore();
  const [phase, setPhase] = useState<"ready" | "play" | "over">("ready");
  const [got, setGot] = useState(0);
  const [flips, setFlips] = useState(0);
  const [record, setRecord] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const go = useRef<HTMLButtonElement>(null);
  const ride = useRef<Ride>(null);
  const pedals = useRef<Pedals>({ gas: false, brake: false });

  const hold = (name: keyof Pedals, on: boolean) => {
    pedals.current[name] = on;
    stage.current?.querySelector(`[data-pedal=${name}]`)?.toggleAttribute("data-on", on);
  };
  const start = () => {
    if (phase === "over") ride.current = null;
    setGot(0);
    setFlips(0);
    setPhase("play");
  };

  useEffect(() => {
    const root = stage.current!;
    const r = (ride.current ??= newRide(Math.random() * 2 ** 32));
    const part = <T extends Element>(name: string) => [...root.querySelectorAll<T & HTMLElement>(`[data-part=${name}]`)];
    const [canvas] = part<HTMLCanvasElement>("road"), [bike] = part("bike"), [meters] = part("meters"), [fuel] = part("fuel");
    const prizes = [[r.goods, part("good")], [r.cans, part("can")]] as const;
    const axles = [...bike.querySelectorAll<SVGElement>("[data-axle]")], spokes = [...bike.querySelectorAll<SVGElement>("[data-wheel]")];
    const ctx = canvas.getContext("2d")!, font = getComputedStyle(root).fontFamily;
    const v: View = { w: 0, h: 0, s: 1, x: 0, y: 0, dust: [] };
    let ahead = 0.34, eye = r.y;

    // late: növbəti addıma çatmayan vaxt, hərəkət onsuz titrəyir
    const draw = (late: number) => {
      const x = r.x + r.vx * late, y = r.y + r.vy * late;
      v.x = x - (v.w / v.s) * ahead;
      // Dar ekranda yol yuxarı qalxır ki, pedallar qabağı örtməsin
      v.y = eye - (v.h / v.s) * (v.w < 560 ? 0.53 : 0.43);
      extend(r, v.x + v.w / v.s + 10);
      // Oyun bitəndə bayraq kuryerin üstünə düşməsin
      paint(ctx, r, v, font, phase === "over" ? 0 : farthest);
      bike.style.transform = `translate(${(x - v.x) * v.s}px, ${v.h - (y - v.y) * v.s}px) rotate(${-(r.a + r.va * late)}rad)`;
      r.wheels.forEach((w, i) => {
        axles[i].style.transform = `translateY(${10 - w.squeeze * 100}px)`;
        spokes[i].style.transform = `rotate(${-w.turn}rad)`;
      });
      for (const [list, nodes] of prizes) {
        nodes.forEach((n) => { n.style.visibility = "hidden"; });
        list.forEach((p, i) => {
          if (p.taken || p.x < v.x - 1 || p.x > v.x + v.w / v.s + 1) return;
          const n = nodes[i % nodes.length];
          n.style.visibility = "";
          n.style.transform = `translate(${(p.x - PRIZE - v.x) * v.s}px, ${v.h - (p.y + PRIZE - v.y) * v.s}px)`;
        });
      }
      if (!meters) return;
      const text = `${Math.floor(r.far)} m`;
      if (meters.textContent !== text) meters.textContent = text;
      fuel.style.transform = `scaleX(${r.fuel})`;
      fuel.parentElement!.toggleAttribute("data-low", r.fuel < 0.25);
    };

    const size = new ResizeObserver(() => {
      const sharp = Math.min(2, devicePixelRatio);
      v.w = root.clientWidth;
      v.h = root.clientHeight;
      v.s = Math.min(31, Math.max(23, 20 + v.w / 70));
      canvas.width = v.w * sharp;
      canvas.height = v.h * sharp;
      ctx.setTransform(sharp, 0, 0, sharp, 0, 0);
      root.style.setProperty("--m", `${v.s}px`);
      draw(0);
    });
    size.observe(root);
    if (phase !== "play") return () => size.disconnect();

    let last = performance.now(), spare = 0, raf = 0;
    const frame = (now: number) => {
      const dt = Math.min(Math.max(now - last, 0), 50) / 1000;
      last = now;
      for (spare += dt; spare >= STEP; spare -= STEP) step(r, pedals.current);
      // Sürət artdıqca qabaq daha çox görünür
      ahead += (0.34 - 0.13 * Math.min(1, Math.max(0, r.vx / 13)) - ahead) * Math.min(1, dt * 2);
      eye += (r.y - eye) * Math.min(1, dt * 6);
      puff(r, v, dt, r.slip ? 40 : r.wheels[0].down && r.vx > 3 ? 9 : 0);
      draw(spare);
      setGot(r.got);
      setFlips(r.flips);
      if (!r.end || r.rest < 1.2) { raf = requestAnimationFrame(frame); return; }
      const far = Math.floor(r.far);
      setRecord(far > farthest);
      saveFarthest(far);
      setPhase("over");
    };
    raf = requestAnimationFrame(frame);

    const key = (e: KeyboardEvent) => {
      const at = e.target as HTMLElement, name = keys[e.code] ?? (["Space", "Enter"].includes(e.code) ? (at.dataset?.pedal as keyof Pedals) : undefined);
      if (!name || (e.type === "keydown" && (e.altKey || e.ctrlKey || e.metaKey || at.closest?.("input, textarea, select, dialog")))) return;
      e.preventDefault();
      hold(name, e.type === "keydown");
    };
    const release = () => { hold("gas", false); hold("brake", false); };
    addEventListener("keydown", key);
    addEventListener("keyup", key);
    addEventListener("blur", release);
    root.querySelector<HTMLElement>("[data-pedal=gas]")!.focus({ preventScroll: true });
    return () => {
      size.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("keydown", key);
      removeEventListener("keyup", key);
      removeEventListener("blur", release);
      release();
    };
    // farthest burada yoxdur: rekord oyun başlayandakı ilə müqayisə olunur
  }, [phase]);

  // Pedallar yox olanda klaviatura ilə oynayan yerini itirməsin
  useEffect(() => {
    if (phase === "over" && document.activeElement === document.body) go.current?.focus({ preventScroll: true });
  }, [phase]);

  const far = Math.floor(ride.current?.far ?? 0), why = ends[ride.current?.end ?? ""];
  return (
    <div className={`${ui.panel} ${css.game}`}>
      <h2>Gözləyərkən oynayın</h2>
      <p>Kuryerlə təpələri aşın: {goods} və yanacağı yığın. Skuterin qabağı qalxanda qazı buraxıb əyləci basın.</p>
      <div ref={stage} className={css.stage} data-service="catdirilma" data-phase={phase}>
        <canvas data-part="road" className={css.road} />
        {Array.from({ length: GOODS }, (_, i) => {
          const src = images[i % images.length];
          return <span key={i} data-part="good" className={`${css.prize} ${css.good}`}>{src ? <img src={src} alt="" width={92} height={92} draggable={false} /> : <Icon name={icon} />}</span>;
        })}
        {Array.from({ length: CANS }, (_, i) => <span key={i} data-part="can" className={css.prize}><Can /></span>)}
        <div data-part="bike" className={css.bike}><Rider className={css.scooter} /></div>

        {phase === "play" ? (
          <>
            <div className={css.panel}>
              <b data-part="meters">0 m</b>
              <span className={css.fuel} role="img" aria-label="Yanacaq"><Can /><span className={css.bar}><i data-part="fuel" /></span></span>
            </div>
            <span className={`${css.panel} ${css.count}`}>{images[0] ? <img src={images[0]} alt="" width={28} height={28} /> : <Icon name={icon} />}<b key={got}>{got}</b></span>
            {flips > 0 && <b key={flips} className={css.flip}>Salto! Yanacaq +10%</b>}
            {(["brake", "gas"] as const).map((name) => (
              <button
                key={name}
                type="button"
                className={css.pedal}
                data-pedal={name}
                onPointerDown={(e) => { if (e.button !== 0) return; e.currentTarget.setPointerCapture(e.pointerId); hold(name, true); }}
                onLostPointerCapture={() => hold(name, false)}
                onContextMenu={(e) => e.preventDefault()}
              >
                <Pedal wide={name === "brake"} />{name === "gas" ? "Qaz" : "Əyləc"}
              </button>
            ))}
          </>
        ) : (
          <div className={css.cover}>
            {phase === "over" && <><b>{why}</b><span>{far} m yol, {got} ədəd yığdınız</span></>}
            <button ref={go} type="button" className={css.start} onClick={start} onKeyDown={(e) => { if (e.repeat) e.preventDefault(); }}>{phase === "over" ? "Yenidən" : "Oyna"}</button>
            {phase === "over" ? <small>{record ? "Yeni rekord!" : `Rekordunuz: ${farthest} m`}</small>
              : <small><span className={css.touch}>Qaz və əyləci basıb saxlayın</span><span className={css.keys}>Sağ ox qaz, sol ox əyləc. Pedalları siçanla da basmaq olar</span></small>}
          </div>
        )}
      </div>
      <p className={shop.sr} role="status">{phase === "over" && `${why}. ${far} metr, ${got} ədəd.`}</p>
    </div>
  );
}
