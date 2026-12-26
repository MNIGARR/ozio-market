/** Kente parçasının toxunma zolağı: pillə, dama və xətt blokları növbə ilə düzülür */
export type Weave = { a: string; b: string; c: string; d: string };
export const weave: Weave = { a: "#f5b614", b: "#d0341c", c: "#13734a", d: "#1d0f0a" };
export default function Kente({ id, w, vertical = false, className }: { id: string; w: Weave; vertical?: boolean; className?: string }) {
  const u = 10; // bir ilmək
  const cells: [number, number, number, number, string][] = [
    // pillə bloku
    [0, 0, 6, 6, w.a], [0, 0, 2, 1, w.b], [4, 0, 2, 1, w.b], [1, 1, 1.500, 1, w.b], [3.500, 1, 1.500, 1, w.b], [2, 2, 2, 2, w.b], [1, 4, 1.500, 1, w.b], [3.500, 4, 1.500, 1, w.b], [0, 5, 2, 1, w.b], [4, 5, 2, 1, w.b],
    // xətt bloku
    [6, 0, 6, 6, w.c], [6, 0, 6, 1, w.d], [6, 2, 6, 1, w.a], [6, 3, 6, 1, w.a], [6, 5, 6, 1, w.d],
    // dama bloku
    [12, 0, 6, 6, w.d], ...Array.from({ length: 18 }, (_, i): [number, number, number, number, string] => [12 + (i % 3) * 2 + (Math.floor(i / 3) % 2), Math.floor(i / 3), 1, 1, w.c]),
    // dikinə xətt bloku
    [18, 0, 6, 6, w.b], [18, 0, 1, 6, w.d], [20, 0, 1, 6, w.a], [21, 0, 1, 6, w.a], [23, 0, 1, 6, w.d],
  ];
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <defs><pattern id={id} width={24 * u} height={6 * u} patternUnits="userSpaceOnUse" patternTransform={vertical ? "rotate(90)" : undefined}>
        {cells.map(([x, y, cw, ch, fill], i) => <rect key={i} x={x * u} y={y * u} width={cw * u + .4} height={ch * u + .4} fill={fill} />)}
      </pattern></defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
