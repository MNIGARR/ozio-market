/** Masai muncuq boyunbağısı: iç-içə muncuq halqaları. İçində nə varsa, günəş kimi parlayır. */
const sets = {
  dawn: ["#fff4dc", "#d1261c", "#ffc23c", "#157f78", "#fff4dc", "#8c1535"],
  dusk: ["#ffc23c", "#fff4dc", "#d1261c", "#ff7a2b", "#157f78", "#fff4dc"],
  leaf: ["#fff4dc", "#8fbf3f", "#ffc23c", "#d1261c", "#fff4dc", "#157f78"],
};
export default function Ring({ tone = "dawn", rows = 3, inner = 40, className }: { tone?: keyof typeof sets; rows?: number; inner?: number; className?: string }) {
  const c = sets[tone], gap = (49 - inner) / rows, bead = gap * .86;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => {
        const r = inner + gap * (i + .5), n = Math.round((2 * Math.PI * r) / (bead * 1.12)), step = 360 / n;
        // Hər halqada muncuqlar bloklarla rəng dəyişir
        return (
          <g key={i}>
            <circle cx={50} cy={50} r={r} fill="none" stroke="#2a0815" strokeWidth={gap * 1.04} />
            {Array.from({ length: n }, (_, k) => <rect key={k} x={50 - bead * .44} y={50 - r - bead / 2} width={bead * .88} height={bead} rx={bead * .34} fill={c[(Math.floor(k / 5) + i * 2) % c.length]} transform={`rotate(${(k * step).toFixed(2)} 50 50)`} />)}
          </g>
        );
      })}
    </svg>
  );
}
