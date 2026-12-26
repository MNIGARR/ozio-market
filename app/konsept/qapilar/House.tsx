import type { ReactNode } from "react";

/** Ndebele evlərinin divar naxışından ilham alan fasad: ağ haşiyə, qalın qara xətt, simmetrik həndəsə */
const K = "#21100f", W = "#fff8ea";
export type Paint = { wall: string; a: string; b: string; c: string };
type Roof = "step" | "gable" | "horn" | "sun" | "zig";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Beads({ x, y, w, h, n, p }: { x: number; y: number; w: number; h: number; n: number; p: Paint }) {
  const ch = h / n, colors = [p.a, p.b, p.c];
  const diamond = (cy: number, k: number) => `M${x + w / 2 - (w / 2) * k} ${cy}L${x + w / 2} ${cy - (ch / 2) * k}L${x + w / 2 + (w / 2) * k} ${cy}L${x + w / 2} ${cy + (ch / 2) * k}Z`;
  return (
    <g stroke={K} strokeWidth={4} strokeLinejoin="round">
      <rect x={x} y={y} width={w} height={h} fill={W} />
      {range(n).map((i) => {
        const cy = y + ch * (i + .5);
        return <g key={i}><path d={diamond(cy, 1)} fill={colors[i % 3]} /><path d={diamond(cy, .56)} fill={W} /><path d={diamond(cy, .2)} fill={K} /></g>;
      })}
    </g>
  );
}

function Steps({ x, y, w, h, n, p }: { x: number; y: number; w: number; h: number; n: number; p: Paint }) {
  const cw = w / n, colors = [p.a, p.b, p.c, p.b];
  const step = (x0: number, base: number, sw: number, sh: number) => `M${x0} ${base}v${-sh / 3}h${sw / 6}v${-sh / 3}h${sw / 6}v${-sh / 3}h${sw / 3}v${sh / 3}h${sw / 6}v${sh / 3}h${sw / 6}v${sh / 3}Z`;
  return (
    <g stroke={K} strokeWidth={4} strokeLinejoin="round">
      <rect x={x} y={y} width={w} height={h} fill={W} />
      {range(n).map((i) => (
        <g key={i}>
          <path d={step(x + cw * i, y + h, cw, h - 5)} fill={colors[i % 4]} />
          <path d={step(x + cw * (i + .28), y + h, cw * .44, h * .5)} fill={W} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
}

function Top({ roof, w, p }: { roof: Roof; w: number; p: Paint }) {
  const m = w / 2, y = 124;
  const line = { stroke: K, strokeWidth: 5, strokeLinejoin: "round" as const };
  if (roof === "step") {
    const s = (hw: number, top: number) => { const d = (y - top) / 4, e = hw / 4; return `M${m - hw} ${y}v${-d}h${e}v${-d}h${e}v${-d}h${e}v${-d}h${2 * e}v${d}h${e}v${d}h${e}v${d}h${e}v${d}Z`; };
    return <g {...line}><path d={s(m - 8, 14)} fill={p.wall} /><path d={s(m - 46, 34)} fill={p.a} /><path d={s(m - 82, 56)} fill={W} /><path d={s(m - 118, 78)} fill={p.b} /></g>;
  }
  if (roof === "gable") {
    const g = (k: number, c: string) => <path d={`M${m - (m - 8) * k} ${y}L${m} ${y - 112 * k}L${m + (m - 8) * k} ${y}Z`} fill={c} />;
    return <g {...line}>{g(1, p.wall)}{g(.74, W)}{g(.56, p.b)}{g(.28, W)}</g>;
  }
  if (roof === "horn") {
    const horn = (x: number, h: number) => <path key={x} d={`M${x - 24} ${y - 30}Q${x - 14} ${y - 40} ${x} ${y - h}Q${x + 14} ${y - 40} ${x + 24} ${y - 30}Z`} fill={p.b} />;
    return <g {...line}>{[34, m, w - 34].map((x) => horn(x, x === m ? 116 : 96))}<rect x={8} y={y - 32} width={w - 16} height={34} fill={p.a} />{range(9).map((i) => <circle key={i} cx={34 + ((w - 68) / 8) * i} cy={y - 15} r={7} fill={W} strokeWidth={3} />)}</g>;
  }
  if (roof === "sun") {
    const r = 100;
    return <g {...line}><path d={`M${m - r} ${y}A${r} ${r} 0 0 1 ${m + r} ${y}Z`} fill={p.b} />{range(11).map((i) => { const a = Math.PI * (i / 10), b = Math.PI * ((i + .5) / 10); return i < 10 && <path key={i} strokeWidth={3} d={`M${m - Math.cos(a) * 50} ${y - Math.sin(a) * 50}L${m - Math.cos(b) * (r - 7)} ${y - Math.sin(b) * (r - 7)}L${m - Math.cos(Math.PI * ((i + 1) / 10)) * 50} ${y - Math.sin(Math.PI * ((i + 1) / 10)) * 50}Z`} fill={i % 2 ? W : p.a} />; })}<path d={`M${m - 48} ${y}A48 48 0 0 1 ${m + 48} ${y}Z`} fill={W} /><path d={`M${m - 26} ${y}A26 26 0 0 1 ${m + 26} ${y}Z`} fill={p.a} /></g>;
  }
  const n = 5, c = (w - 16) / n;
  return <g {...line}>{range(n).map((i) => <g key={i}><path d={`M${8 + c * i} ${y}L${8 + c * (i + .5)} ${y - 74}L${8 + c * (i + 1)} ${y}Z`} fill={[p.a, p.b, p.c, p.b, p.a][i]} /><path strokeWidth={3} d={`M${8 + c * (i + .26)} ${y}L${8 + c * (i + .5)} ${y - 38}L${8 + c * (i + .74)} ${y}Z`} fill={W} /></g>)}</g>;
}

export default function House({ w = 300, h = 470, id, name, roof, paint: p, door = "arch", children }: { w?: number; h?: number; id: string; name: string; roof: Roof; paint: Paint; door?: "arch" | "step"; children?: ReactNode }) {
  const dl = 76, dr = w - 76, dt = 262, rad = (dr - dl) / 2, base = h - 26;
  const opening = door === "arch"
    ? `M${dl} ${base}V${dt + rad * .8}A${rad} ${rad * .8} 0 0 1 ${dr} ${dt + rad * .8}V${base}`
    : `M${dl} ${base}V${dt + 62}h24v-28h24v-28H${dr - 48}v28h24v28h24V${base}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <defs><linearGradient id={`in-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c0f12" /><stop offset="1" stopColor="#8a3016" /></linearGradient></defs>
      <Top roof={roof} w={w} p={p} />
      <rect x={8} y={124} width={w - 16} height={h - 124} fill={p.wall} stroke={K} strokeWidth={5} />
      <Steps x={8} y={124} w={w - 16} h={48} n={Math.round(w / 50)} p={p} />
      <Beads x={20} y={246} w={34} h={h - 270} n={Math.round((h - 270) / 50)} p={p} />
      <Beads x={w - 54} y={246} w={34} h={h - 270} n={Math.round((h - 270) / 50)} p={p} />
      <path d={opening} fill="none" stroke={K} strokeWidth={34} strokeLinejoin="miter" />
      <path d={opening} fill="none" stroke={W} strokeWidth={26} />
      <path d={opening} fill="none" stroke={p.a} strokeWidth={12} />
      <path d={opening} fill={`url(#in-${id})`} stroke={K} strokeWidth={4} />
      <rect x={20} y={184} width={w - 40} height={50} rx={6} fill={K} />
      <rect x={25} y={189} width={w - 50} height={40} rx={3} fill="none" stroke={p.b} strokeWidth={2} />
      <text x={w / 2} y={220} textAnchor="middle" fill={W} fontSize={33} fontWeight={800} style={{ fontFamily: "var(--head)" }}>{name}</text>
      {children}
      <rect x={dl - 26} y={base} width={dr - dl + 52} height={26} fill={W} stroke={K} strokeWidth={5} />
    </svg>
  );
}
