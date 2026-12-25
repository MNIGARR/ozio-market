// İllüstrasiyalar üçün ortaq köməkçilər: təsadüfi ədədlər, formalar, işıq filtrləri.
export function rng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = (min = 0, max = 1) => min + next() * (max - min);
  r.pick = (list) => list[Math.floor(next() * list.length)];
  return r;
}

export const f = (n) => Math.round(n * 10) / 10;
const f2 = (n) => Math.round(n * 1000) / 1000;
export const TAU = Math.PI * 2;
export const polar = (cx, cy, radius, angle) => [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];

/** Nöqtələrdən keçən hamar qapalı əyri. */
export function smooth(pts) {
  const n = pts.length;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [pts[(i - 1 + n) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + "Z";
}

/** Nizamsız dairəvi ləkə. */
export function blob(r, cx, cy, rx, ry = rx, wobble = 0.14, n = 9) {
  const start = r(0, TAU);
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = start + (i / n) * TAU;
    const k = 1 + r(-wobble, wobble);
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return smooth(pts);
}

/** Hündürlük xəritəsi + işıq: düz formaya həcm, səth toxuması və parıltı verir. */
export function relief(id, { blur = 10, freq = 0.03, noise = 0.3, scale = 14, gloss = 0.35, shine = 22, seed = 1, ambient = 0.3 } = {}) {
  return `<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="4" seed="${seed}" result="n"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="${blur}" result="b"/>
<feComposite in="b" in2="n" operator="arithmetic" k1="0" k2="1" k3="${noise}" k4="0" result="h"/>
<feDiffuseLighting in="h" surfaceScale="${scale}" diffuseConstant="1.15" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="52"/></feDiffuseLighting>
<feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="${f2((1 - ambient) / 0.9)}" k2="${ambient}" k3="0" k4="0" result="c"/>
<feSpecularLighting in="h" surfaceScale="${scale}" specularConstant="1" specularExponent="${shine}" lighting-color="#fff6e0" result="s"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting>
<feComposite in="c" in2="s" operator="arithmetic" k1="0" k2="1" k3="${gloss}" k4="0" result="r"/>
<feComposite in="r" in2="SourceAlpha" operator="in"/></filter>`;
}

export const soft = (id, dev) =>
  `<filter id="${id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${dev}"/></filter>`;

export const radial = (id, stops, attrs = "") =>
  `<radialGradient id="${id}" ${attrs}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("")}</radialGradient>`;

export const linear = (id, stops, attrs = 'x1="0" y1="0" x2="0" y2="1"') =>
  `<linearGradient id="${id}" ${attrs}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("")}</linearGradient>`;

/** Altında yumşaq kölgəsi olan forma. */
export const piece = (d, fill, filter, { dx = 7, dy = 11, shade = 0.42, extra = "", transform = "" } = {}) =>
  `<g${transform ? ` transform="${transform}"` : ""}><path d="${d}" transform="translate(${dx} ${dy})" fill="#1a0c04" opacity="${shade}" filter="url(#sh)"/><g filter="url(#${filter})"><path d="${d}" fill="${fill}"/>${extra}</g></g>`;
