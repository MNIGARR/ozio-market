import { height, slope, type Ride } from "@/lib/hill";
import { houses } from "./scenes";

/* Oyunun yolu və fonu. Rənglər ana səhifədəki səhnələrlə eynidir (scenes.tsx). */

const INK = "#231942";
/** w, h: səhnənin ölçüsü piksellə. s: bir metr neçə pikseldir. x, y: sol aşağı künc metrlə. */
export type View = { w: number; h: number; s: number; x: number; y: number; dust: { x: number; y: number; vx: number; vy: number; age: number }[] };

/** Eyni yerdə həmişə eyni təsadüfi ədəd: ağac və daşlar yerindən tərpənmir */
const spot = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const TOWN = 520 * 0.55;
let town: Path2D | undefined, cloud: Path2D | undefined;

export function paint(ctx: CanvasRenderingContext2D, r: Ride, v: View, font: string, record: number) {
  town ??= new Path2D(`${houses}M0 391H520V1400H0Z`);
  cloud ??= new Path2D("M-44 16Q-58 14-54 0-48-12-34-8-28-28-6-24 10-32 22-14 42-18 46 0 48 16 34 16Z");
  const { w, h, s } = v;
  const X = (x: number) => (x - v.x) * s, Y = (y: number) => h - (y - v.y) * s;
  const each = (gap: number, pad: number, fn: (n: number, x: number) => void) => { for (let n = Math.floor((v.x - pad) / gap); n * gap < v.x + w / s + pad; n++) fn(n, n * gap); };
  const lift = Math.max(-26, Math.min(26, v.y * s * 0.05));
  ctx.clearRect(0, 0, w, h);
  ctx.lineJoin = ctx.lineCap = "round";

  // Buludlar, şəhər, uzaq təpələr: nə qədər uzaqdırsa, o qədər yavaş keçir
  ctx.fillStyle = "rgb(255 255 255 / .55)";
  for (let n = Math.floor((v.x * s * 0.05) / 330) - 1; n * 330 - v.x * s * 0.05 < w + 80; n++) {
    ctx.save(); ctx.translate(n * 330 + 150 * spot(n) - v.x * s * 0.05, 34 + 44 * spot(n + 9)); ctx.scale(0.7 + 0.3 * spot(n + 5), 0.7); ctx.fill(cloud); ctx.restore();
  }
  ctx.fillStyle = "rgb(255 255 255 / .2)";
  const far = v.x * s * 0.12;
  for (let n = Math.floor(far / TOWN); n * TOWN < far + w; n++) { ctx.save(); ctx.translate(n * TOWN - far, h * 0.56 + lift - 392 * 0.55); ctx.scale(0.55, 0.55); ctx.fill(town); ctx.restore(); }
  for (const [speed, top, size, fill] of [[0.25, 0.6, 20, "#8fd0a0"], [0.42, 0.7, 26, "#5fb56c"]] as const) {
    const off = v.x * s * speed;
    ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w + 12; x += 12) ctx.lineTo(x, h * top + lift * (1 + speed) + size * (Math.sin((x + off) / 97) + 0.6 * Math.sin((x + off) / 41 + 2)));
    ctx.lineTo(w + 12, h); ctx.fillStyle = fill; ctx.fill();
  }

  // Yolun kənarı: ağac, kol, hər 50 metrdə lövhə, rekordun bayrağı
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  const blob = (list: number[][], fill: string) => { ctx.beginPath(); for (const [x, y, q] of list) { ctx.moveTo(x + q, y); ctx.arc(x, y, q, 0, 7); } ctx.stroke(); ctx.fillStyle = fill; ctx.fill(); };
  each(6.5, 4, (n, at) => {
    const kind = spot(n), x = at + 4 * spot(n + 3), q = s * (0.8 + 0.4 * spot(n + 7));
    if (kind > 0.62 || x < -6) return;
    ctx.save(); ctx.translate(X(x), Y(height(r, x)) + 4);
    if (kind < 0.36) {
      ctx.fillStyle = "#a5683a"; ctx.beginPath(); ctx.rect(-q * 0.14, -q * 1.9, q * 0.28, q * 1.9); ctx.fill(); ctx.stroke();
      blob([[-q * 0.55, -q * 2, q * 0.62], [q * 0.55, -q * 2, q * 0.62], [0, -q * 2.7, q * 0.78]], kind < 0.18 ? "#46a43f" : "#3a7a35");
    } else blob([[-q * 0.5, -q * 0.2, q * 0.42], [q * 0.5, -q * 0.2, q * 0.42], [0, -q * 0.45, q * 0.55]], "#57b84d");
    ctx.restore();
  });
  const post = (x: number, tall: number) => { ctx.beginPath(); ctx.moveTo(X(x), Y(height(r, x)) + 4); ctx.lineTo(X(x), Y(height(r, x)) - tall); ctx.lineWidth = 7; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = "#e8ecf7"; ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 2; };
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `700 13px ${font}`;
  const sign = (x: number, tall: number, text: string, fill: string, color: string) => {
    const wide = ctx.measureText(text).width + 16, px = X(x), py = Y(height(r, x)) - tall;
    post(x, tall);
    ctx.beginPath(); ctx.roundRect(px - wide / 2, py - 12, wide, 24, 5); ctx.fillStyle = fill; ctx.fill(); ctx.stroke();
    ctx.fillStyle = color; ctx.fillText(text, px, py + 1);
  };
  each(50, 3, (n, at) => { if (n > 0 && Math.abs(at - record) > 3) sign(at, 58, `${at} m`, "#fff", INK); });
  if (record > 5 && X(record) > -60 && X(record) < w + 60) sign(record, 84, "Rekord", "#c9004d", "#fff");

  // Torpaq, içindəki daşlar, üstündəki ot
  const line = (deep: number) => { for (let x = -6; x <= w + 6; x += 5) ctx.lineTo(x, Y(height(r, v.x + x / s)) + deep); };
  ctx.beginPath(); line(0); ctx.lineTo(w + 6, h + 6); ctx.lineTo(-6, h + 6); ctx.closePath();
  const soil = ctx.createLinearGradient(0, h * 0.4, 0, h); soil.addColorStop(0, "#b9743f"); soil.addColorStop(1, "#7a4a26");
  ctx.fillStyle = soil; ctx.fill();
  ctx.fillStyle = "rgb(74 38 18 / .32)";
  each(1.3, 1, (n, at) => {
    const x = at + spot(n), y = Y(height(r, x)) + s * (1 + 5.5 * spot(n + 2)), q = 2.5 + 4 * spot(n + 4);
    ctx.beginPath(); ctx.ellipse(X(x), y, q * 1.6, q, spot(n + 6) * 3, 0, 7); ctx.fill();
  });
  ctx.beginPath(); line(0);
  for (let x = w + 6; x >= -6; x -= 5) { const at = v.x + x / s; ctx.lineTo(x, Y(height(r, at)) + 11 + 3 * Math.sin(at * 5)); }
  ctx.closePath(); ctx.fillStyle = "#62c04e"; ctx.fill();
  ctx.beginPath(); line(0); ctx.lineWidth = 3; ctx.stroke();

  for (const d of v.dust) { ctx.beginPath(); ctx.arc(X(d.x), Y(d.y), 3 + d.age * 12, 0, 7); ctx.fillStyle = `rgb(255 255 255 / ${0.75 * (1 - d.age / 0.6)})`; ctx.fill(); }
}

/** Arxa təkərin altından çıxan toz */
export function puff(r: Ride, v: View, dt: number, much: number) {
  for (const d of v.dust) { d.age += dt; d.x += d.vx * dt; d.y += d.vy * dt; }
  v.dust = v.dust.filter((d) => d.age < 0.6);
  if (Math.random() > much * dt || v.dust.length > 40) return;
  const x = r.x - 1 * Math.cos(r.a), m = slope(r, x);
  v.dust.push({ x, y: height(r, x) + 0.1, vx: r.vx * 0.4 - 2 * Math.random(), vy: r.vx * 0.4 * m + 1.2 * Math.random(), age: 0 });
}
