"use client";

import { useEffect, useRef } from "react";
import type { ParticleKind } from "@/lib/dishes";

type P = { kind: ParticleKind; x: number; y: number; vx: number; vy: number; size: number; rot: number; spin: number; phase: number; color: string; alpha: number; dying: boolean };

const palette: Record<ParticleKind, string[]> = {
  petal: ["#e8432f", "#f2613f", "#fff6e6", "#5fae5a", "#fbd34d"],
  saffron: ["#b3240c", "#d2420f", "#8f1708", "#e8741a"],
  vine: ["#8a4a2c", "#a8683a", "#6f7a34", "#7a2f52"],
  ember: ["#ffb347", "#ff7a14", "#ffd98a", "#ff4d0c"],
  sugar: ["#ffffff", "#dcecff", "#ffe6ad"],
};
const amount: Record<ParticleKind, number> = { petal: 34, saffron: 40, vine: 24, ember: 80, sugar: 80 };
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function spawn(kind: ParticleKind, w: number, h: number, anywhere: boolean): P {
  const depth = rand(0.45, 1.5);
  const p: P = { kind, x: rand(0, w), y: anywhere ? rand(0, h) : -30, vx: 0, vy: 0, size: 10 * depth, rot: rand(0, 6.28), spin: rand(-1, 1), phase: rand(0, 6.28), color: palette[kind][Math.floor(Math.random() * palette[kind].length)], alpha: 0, dying: false };
  if (kind === "petal") { p.vx = rand(26, 70) * depth; p.vy = rand(12, 34) * depth; if (!anywhere) { p.x = rand(-w * 0.4, w); } }
  if (kind === "saffron") { p.vx = rand(-12, 16); p.vy = rand(10, 30) * depth; p.size = 15 * depth; }
  if (kind === "vine") { p.vx = rand(-34, -8); p.vy = rand(20, 46) * depth; p.size = 13 * depth; }
  if (kind === "ember") { p.vx = rand(-14, 22); p.vy = -rand(40, 130) * depth; p.size = rand(1, 3.2); if (!anywhere) p.y = h * rand(0.78, 0.95); }
  if (kind === "sugar") { p.vx = rand(-5, 5); p.vy = rand(5, 18) * depth; p.size = rand(0.7, 2.3); if (!anywhere) p.y = -5; }
  return p;
}

function draw(c: CanvasRenderingContext2D, p: P, t: number) {
  c.save();
  c.translate(p.x, p.y);
  c.globalAlpha = p.alpha;
  c.fillStyle = c.strokeStyle = p.color;
  const s = p.size;
  if (p.kind === "petal") {
    c.rotate(p.rot);
    c.scale(1, 0.45 + 0.4 * Math.abs(Math.sin(t * 1.3 + p.phase)));
    c.beginPath();
    c.moveTo(-s, 0);
    c.bezierCurveTo(-s * 0.4, -s, s * 0.8, -s * 0.8, s, 0);
    c.bezierCurveTo(s * 0.8, s * 0.7, -s * 0.4, s * 0.8, -s, 0);
    c.fill();
  } else if (p.kind === "saffron") {
    c.rotate(p.rot);
    c.lineWidth = Math.max(1.2, s * 0.13);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-s, 0);
    c.bezierCurveTo(-s * 0.3, -s * 0.5, s * 0.3, s * 0.4, s, -s * 0.15);
    c.moveTo(s * 0.45, 0);
    c.lineTo(s * 0.95, s * 0.28);
    c.stroke();
  } else if (p.kind === "vine") {
    c.rotate(p.rot);
    c.scale(0.5 + 0.5 * Math.abs(Math.cos(t + p.phase)), 1);
    c.beginPath();
    const pts = [[0, -1], [0.24, -0.5], [0.78, -0.62], [0.62, -0.12], [0.95, 0.3], [0.42, 0.36], [0.3, 0.78], [0, 0.5], [-0.3, 0.78], [-0.42, 0.36], [-0.95, 0.3], [-0.62, -0.12], [-0.78, -0.62], [-0.24, -0.5]];
    pts.forEach(([x, y], i) => (i ? c.lineTo(x * s, y * s) : c.moveTo(x * s, y * s)));
    c.closePath();
    c.fill();
  } else {
    const flicker = 0.55 + 0.45 * Math.sin(t * (p.kind === "ember" ? 9 : 2) + p.phase);
    c.globalAlpha = p.alpha * flicker;
    if (p.kind === "ember") {
      c.globalCompositeOperation = "lighter";
      c.beginPath();
      c.arc(0, 0, s * 3.2, 0, 6.29);
      c.globalAlpha *= 0.22;
      c.fill();
      c.globalAlpha = p.alpha * flicker;
    }
    c.beginPath();
    c.arc(0, 0, s, 0, 6.29);
    c.fill();
  }
  c.restore();
}

export default function Particles({ kind, running }: { kind: ParticleKind; running: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const current = useRef(kind);
  current.current = kind;

  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext("2d");
    if (!el || !c || !running || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, h = 0, frame = 0, last = performance.now(), active = current.current;
    let list: P[] = [];

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const count = (k: ParticleKind) => Math.round(amount[k] * Math.min(1, 0.4 + w / 1800));
    const fill = (k: ParticleKind) => Array.from({ length: count(k) }, () => spawn(k, w, h, true));
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      const t = now / 1000;
      last = now;
      if (active !== current.current) {
        active = current.current;
        for (const p of list) p.dying = true;
        list.push(...fill(active));
      }
      c.clearRect(0, 0, w, h);
      list = list.flatMap((p) => {
        p.x += (p.vx + Math.sin(t * 0.9 + p.phase) * 16) * dt;
        p.y += p.vy * dt;
        p.rot += p.spin * dt;
        p.alpha = p.dying ? p.alpha - dt * 1.6 : Math.min(0.95, p.alpha + dt * 0.9);
        if (p.dying && p.alpha <= 0) return [];
        if (p.y > h + 40 || p.y < -40 || p.x > w + 60 || p.x < -w * 0.45) return p.dying ? [] : [spawn(active, w, h, false)];
        draw(c, p, t);
        return [p];
      });
      frame = requestAnimationFrame(tick);
    };

    resize();
    list = fill(active);
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [running]);

  return <canvas ref={canvas} className="particles" aria-hidden="true" />;
}
