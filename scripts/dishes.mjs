import { rng, f, TAU, polar, blob, relief, soft, radial, linear, piece, smooth } from "./art-kit.mjs";

const C = 500;
const svg = (defs, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1000" height="1000" viewBox="0 0 1000 1000"><defs>${soft("sh", 7)}${soft("sh2", 16)}${soft("b3", 3)}${soft("b8", 8)}${defs}</defs>${body}</svg>`;

const ring = (r, color, w, o = 1, extra = "") =>
  `<circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}" opacity="${o}" ${extra}/>`;

function leaf(r, x, y, size, angle, color = "#4c8a2f") {
  // Üç dilimli göyərti yarpağı
  let d = "";
  for (const [a, k] of [[-0.75, 0.8], [0, 1.05], [0.75, 0.8]]) {
    const [tx, ty] = polar(0, 0, size * k, a);
    const [lx, ly] = polar(0, 0, size * 0.62, a - 0.42);
    const [rx, ry] = polar(0, 0, size * 0.62, a + 0.42);
    d += `M0 0Q${f(lx)} ${f(ly)} ${f(tx)} ${f(ty)}Q${f(rx)} ${f(ry)} 0 0Z`;
  }
  const veins = [-0.75, 0, 0.75].map((a) => { const [tx, ty] = polar(0, 0, size * 0.72, a); return `M0 0L${f(tx)} ${f(ty)}`; }).join("");
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(angle)})"><path d="${d}" transform="translate(4 7)" fill="#160c04" opacity=".38" filter="url(#b3)"/><path d="M0 0L${f(-size * 0.7)} ${f(r(-6, 6))}" stroke="${color}" stroke-width="4" stroke-linecap="round"/><g filter="url(#leafy)"><path d="${d}" fill="${color}"/></g><path d="${veins}" stroke="#d5ecb0" stroke-width="1.6" opacity=".55" fill="none"/></g>`;
}
const leafy = relief("leafy", { blur: 3, freq: 0.05, noise: 0.25, scale: 5, gloss: 0.18 });

function seed(r, x, y, s = 13) {
  const d = blob(r, x, y, s, s * 0.78, 0.12, 7);
  return `<path d="${d}" transform="translate(3 5)" fill="#1c0508" opacity=".45" filter="url(#b3)"/><path d="${d}" fill="${r.pick(["#c4163a", "#a80f2e", "#d92a4a"])}"/><ellipse cx="${f(x - s * 0.3)}" cy="${f(y - s * 0.3)}" rx="${f(s * 0.3)}" ry="${f(s * 0.2)}" fill="#fff" opacity=".75"/>`;
}

export function qutab() {
  const r = rng(11);
  const defs = [
    leafy,
    relief("iron", { blur: 4, freq: 0.09, noise: 0.5, scale: 5, gloss: 0.16, seed: 4 }),
    relief("dough", { blur: 13, freq: 0.022, noise: 0.62, scale: 17, gloss: 0.3, shine: 16, seed: 9 }),
    relief("powder", { blur: 5, freq: 0.16, noise: 0.9, scale: 9, gloss: 0.1 }),
    relief("bowl", { blur: 5, freq: 0.01, noise: 0.05, scale: 9, gloss: 0.5 }),
    radial("sac", [[0, "#4a4a4c"], [0.7, "#343437"], [0.93, "#232326"], [1, "#3f3f43"]]),
    radial("dg", [[0, "#fbe7b8"], [0.65, "#f3d08c"], [1, "#d99b4c"]], 'cx=".5" cy=".75" r=".8"'),
  ].join("");
  let body = `<g filter="url(#iron)"><circle cx="${C}" cy="${C}" r="488" fill="url(#sac)"/></g>${ring(470, "#000", 10, 0.35)}${ring(478, "#8d8d92", 3, 0.55)}${ring(400, "#000", 2, 0.25)}`;
  const n = 6;
  const R = 208;
  const half = `M${-R} 6C${-R} ${-R * 0.72} ${-R * 0.55} ${-R} 0 ${-R}C${R * 0.55} ${-R} ${R} ${-R * 0.72} ${R} 6C${R * 0.6} 30 ${-R * 0.6} 34 ${-R} 6Z`;
  let defsClip = `<clipPath id="half"><path d="${half}"/></clipPath>`;
  for (let i = 0; i < n; i++) {
    let marks = "";
    for (let k = 0; k < 9; k++) marks += `<path d="${blob(r, r(-150, 150), r(-165, 0), r(28, 60), r(20, 44), 0.3)}" fill="#5f8f2c" opacity="${f(r(0.2, 0.42))}" filter="url(#b8)"/>`;
    for (let k = 0; k < 26; k++) { const s = r(7, 27); marks += `<path d="${blob(r, r(-185, 185), r(-195, 12), s, s * r(0.55, 0.95), 0.34)}" fill="${r.pick(["#8a4415", "#a35a1f", "#6d300d", "#b8712e"])}" opacity="${f(r(0.45, 0.88))}" filter="url(#b3)"/>`; }
    const rim = `<path d="M${-R + 14} -6C${-R + 14} ${-R * 0.68} ${-R * 0.52} ${-R + 15} 0 ${-R + 15}C${R * 0.52} ${-R + 15} ${R - 14} ${-R * 0.68} ${R - 14} -6" fill="none" stroke="#a9682a" stroke-width="5" opacity=".5" stroke-dasharray="15 9"/>`;
    body += piece(half, "url(#dg)", "dough", { dx: 9, dy: 14, shade: 0.6, extra: `<g clip-path="url(#half)">${marks}${rim}</g>`, transform: `translate(${C} ${C}) rotate(${i * (360 / n) + 14}) translate(26 -196) rotate(17)` });
  }
  // Sumaq kasası
  body += `<circle cx="508" cy="514" r="122" fill="#120a04" opacity=".6" filter="url(#sh2)"/><g filter="url(#bowl)"><circle cx="${C}" cy="${C}" r="118" fill="#e9efe9"/></g><circle cx="${C}" cy="${C}" r="107" fill="none" stroke="#1f7f86" stroke-width="5"/><circle cx="${C}" cy="${C}" r="97" fill="#43131b"/><g filter="url(#powder)"><path d="${blob(r, C, C, 90, 88, 0.05, 12)}" fill="#8f1f33"/></g>`;
  body += leaf(r, 488, 496, 46, -50, "#5c9a35") + leaf(r, 520, 512, 40, 40, "#437f2a");
  for (let i = 0; i < 9; i++) { const [x, y] = polar(C, C, r(405, 447), r(0, TAU)); body += leaf(r, x, y, r(24, 38), r(0, 360), r.pick(["#5c9a35", "#437f2a", "#6fae42"])); }
  for (let i = 0; i < 16; i++) { const [x, y] = polar(C, C, r(415, 455), r(0, TAU)); body += seed(r, x, y, r(9, 13)); }
  return svg(defs + defsClip, body);
}

export function plov() {
  const r = rng(27);
  const defs = [
    leafy,
    relief("glaze", { blur: 9, freq: 0.012, noise: 0.08, scale: 12, gloss: 0.45, shine: 30 }),
    relief("grain", { blur: 26, freq: 0.05, noise: 0.35, scale: 15, gloss: 0.08, ambient: 0.45, seed: 3 }),
    relief("meat", { blur: 9, freq: 0.045, noise: 0.75, scale: 17, gloss: 0.4, shine: 14, seed: 6 }),
    relief("fruit", { blur: 9, freq: 0.03, noise: 0.42, scale: 14, gloss: 0.55, shine: 20, seed: 2 }),
    relief("crust", { blur: 5, freq: 0.07, noise: 0.8, scale: 11, gloss: 0.35, shine: 14, seed: 8 }),
    radial("plate", [[0, "#1f9aa0"], [0.72, "#17858f"], [0.76, "#0f6a78"], [1, "#1a93a0"]]),
    radial("apri", [[0, "#ffb347"], [0.7, "#ee7f1a"], [1, "#b9500b"]]),
    radial("nut", [[0, "#e3b071"], [0.7, "#b97a3a"], [1, "#7c4516"]]),
  ].join("");
  let body = `<g filter="url(#glaze)"><circle cx="${C}" cy="${C}" r="488" fill="url(#plate)"/></g>`;
  // Boşqabın kənar naxışı
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * 360;
    body += `<g transform="rotate(${f(a)} ${C} ${C}) translate(${C} 58)"><path d="M0 -26L17 0L0 26L-17 0Z" fill="${i % 2 ? "#f3f1e2" : "#123f63"}"/><path d="M0 -12L8 0L0 12L-8 0Z" fill="${i % 2 ? "#123f63" : "#f5b83d"}"/><circle cx="47" cy="3" r="5" fill="#f3f1e2"/></g>`;
  }
  body += ring(478, "#f3f1e2", 5, 0.9) + ring(397, "#f3f1e2", 6, 0.9) + ring(388, "#123f63", 4, 0.9);
  body += `<circle cx="508" cy="514" r="372" fill="#04262b" opacity=".6" filter="url(#sh2)"/>`;
  // Qazmaq
  for (let i = 0; i < 13; i++) {
    const a = (i / 13) * TAU + r(-0.1, 0.1);
    const [x, y] = polar(C, C, 322, a);
    const s = r(62, 82);
    const pts = [0, 1, 2, 3].map((k) => polar(x, y, s * r(0.8, 1.1), a + 0.6 + (k / 4) * TAU));
    let spots = "";
    for (let k = 0; k < 6; k++) spots += `<path d="${blob(r, x + r(-36, 36), y + r(-36, 36), r(8, 20), r(7, 15), 0.3)}" fill="#8f4408" opacity="${f(r(0.3, 0.65))}" filter="url(#b3)"/>`;
    body += piece(`M${pts.map((p) => p.map(f).join(" ")).join("L")}Z`, r.pick(["#e79a2b", "#d98620", "#f0ab3d"]), "crust", { extra: spots });
  }
  // Düyü
  let rice = `<path d="${blob(r, C, C, 326, 322, 0.035, 18)}" fill="#d9a83c"/>`;
  for (let i = 0; i < 2600; i++) {
    const rad = Math.sqrt(r()) * 326;
    const a = r(0, TAU);
    const [x, y] = polar(C, C, rad, a);
    const saffron = Math.sin(a * 3 + rad / 55) > 0.05;
    const color = saffron ? r.pick(["#ffc52e", "#f7ad18", "#ffd65a", "#ee9a10"]) : r.pick(["#fff8e4", "#f8ebc9", "#fffdf3", "#f0dcae"]);
    const [dx, dy] = polar(0, 0, r(8, 12), r(0, TAU));
    const w = r(5.4, 7.2);
    rice += `<path d="M${f(x - dx + 1.6)} ${f(y - dy + 2.8)}l${f(dx * 2)} ${f(dy * 2)}" stroke="#6b3d08" stroke-width="${f(w)}" opacity=".5"/><path d="M${f(x - dx)} ${f(y - dy)}l${f(dx * 2)} ${f(dy * 2)}" stroke="${color}" stroke-width="${f(w)}"/>`;
  }
  body += `<g filter="url(#grain)" stroke-linecap="round" fill="none">${rice}</g>`;
  // Ət, ərik qurusu, şabalıd
  for (let i = 0; i < 7; i++) {
    const [x, y] = polar(C, C, i === 0 ? 10 : r(95, 128), (i / 6) * TAU + 0.3);
    const s = r(56, 70);
    let marks = "";
    for (let k = 0; k < 7; k++) marks += `<path d="M${f(x + r(-42, 10))} ${f(y + r(-38, 38))}q${f(r(12, 26))} ${f(r(-9, 9))} ${f(r(30, 50))} ${f(r(-8, 8))}" stroke="${r.pick(["#5a2208", "#c98050", "#6f2c0c"])}" stroke-width="${f(r(3, 7))}" opacity=".6" fill="none"/>`;
    body += piece(blob(r, x, y, s, s * 0.82, 0.17, 7), r.pick(["#9a4a1f", "#873c16", "#a75528"]), "meat", { extra: marks });
  }
  for (let i = 0; i < 9; i++) {
    const [x, y] = polar(C, C, r(198, 262), (i / 9) * TAU + r(-0.12, 0.12));
    const s = r(37, 45);
    body += piece(blob(r, x, y, s, s * 0.84, 0.08, 8), "url(#apri)", "fruit", { extra: `<path d="M${f(x - s * 0.5)} ${f(y + 4)}q${f(s * 0.5)} -14 ${f(s)} -2" stroke="#a5440a" stroke-width="5" fill="none" opacity=".6"/>` });
  }
  for (let i = 0; i < 8; i++) {
    const [x, y] = polar(C, C, r(180, 270), (i / 8) * TAU + 0.36 + r(-0.1, 0.1));
    body += piece(blob(r, x, y, 31, 27, 0.12, 6), "url(#nut)", "fruit");
  }
  for (let i = 0; i < 34; i++) { const [x, y] = polar(C, C, r(60, 300), r(0, TAU)); body += piece(blob(r, x, y, r(11, 15), r(9, 11), 0.16, 6), r.pick(["#3a1510", "#4c1d12", "#2b0f0c"]), "crust", { dx: 3, dy: 5 }); }
  for (let i = 0; i < 7; i++) { const [x, y] = polar(C, C, r(40, 230), r(0, TAU)); body += leaf(r, x, y, r(25, 36), r(0, 360), r.pick(["#5c9a35", "#437f2a"])); }
  return svg(defs, body);
}

export function dolma() {
  const r = rng(52);
  const defs = [
    leafy,
    relief("glaze", { blur: 9, freq: 0.012, noise: 0.06, scale: 12, gloss: 0.4, shine: 30 }),
    relief("roll", { blur: 15, freq: 0.028, noise: 0.4, scale: 24, gloss: 0.5, shine: 17, seed: 5 }),
    relief("yog", { blur: 7, freq: 0.016, noise: 0.55, scale: 13, gloss: 0.35, shine: 26, seed: 12 }),
    radial("plate", [[0, "#f4efe4"], [0.7, "#fbf8f0"], [0.745, "#d9d2c4"], [0.77, "#fffdf6"], [1, "#efe9dc"]]),
  ].join("");
  let body = `<g filter="url(#glaze)"><circle cx="${C}" cy="${C}" r="488" fill="url(#plate)"/></g>`;
  for (let i = 0; i < 20; i++) {
    body += `<g transform="rotate(${i * 18} ${C} ${C}) translate(${C} 72)" fill="none" stroke="#8b2350" stroke-width="5" stroke-linecap="round"><path d="M-66 8C-44 -30 -22 -30 0 8S44 46 66 8"/><circle cx="-33" cy="6" r="8" fill="#8b2350" stroke="none"/><circle cx="33" cy="4" r="8" fill="#5a7a35" stroke="none"/></g>`;
  }
  body += ring(474, "#8b2350", 5) + ring(392, "#8b2350", 4) + ring(383, "#5a7a35", 3);
  const roll = (x, y, rot, len, wid) => {
    const L = len / 2, W = wid / 2;
    const d = smooth([[-L, r(-6, 6)], [-L * 0.82, -W * 0.86], [-L * 0.2, -W * r(0.96, 1.08)], [L * 0.5, -W], [L * 0.94, -W * 0.7], [L, r(-6, 6)], [L * 0.86, W * 0.82], [L * 0.2, W * r(0.96, 1.08)], [-L * 0.5, W], [-L * 0.92, W * 0.7]]);
    let v = `<path d="M${f(-L * 0.9)} ${f(r(-8, 8))}Q0 ${f(r(-14, 14))} ${f(L * 0.92)} ${f(r(-8, 8))}" stroke="#c3cc7a" stroke-width="4" fill="none" opacity=".75"/>`;
    for (let k = -3; k <= 3; k++) for (const s of [-1, 1]) v += `<path d="M${f(k * L * 0.27)} 0q${f(L * 0.12)} ${f(s * W * 0.5)} ${f(L * 0.3)} ${f(s * W * 0.95)}" stroke="#bcc56f" stroke-width="2.4" fill="none" opacity=".55"/>`;
    v += `<path d="M${f(L * 0.3)} ${f(-W)}Q${f(L * 0.05)} 0 ${f(L * 0.38)} ${f(W)}" stroke="#20280c" stroke-width="6" fill="none" opacity=".5"/>`;
    for (let k = 0; k < 5; k++) v += `<path d="${blob(r, r(-L, L) * 0.8, r(-W, W) * 0.7, r(9, 22), r(6, 13), 0.3)}" fill="${r.pick(["#39431a", "#8f9440", "#2e3a14"])}" opacity=".4" filter="url(#b3)"/>`;
    return piece(d, r.pick(["#66752b", "#5a6b26", "#738033", "#4f6123"]), "roll", { dx: 6, dy: 10, shade: 0.5, extra: v, transform: `translate(${f(x)} ${f(y)}) rotate(${f(rot)})` });
  };
  body += `<circle cx="506" cy="512" r="348" fill="#2a1a10" opacity=".3" filter="url(#sh2)"/><circle cx="${C}" cy="${C}" r="338" fill="#c9a24a" opacity=".55"/>`;
  for (let i = 0; i < 17; i++) { const a = (i / 17) * TAU; const [x, y] = polar(C, C, 268, a); body += roll(x, y, (a * 180) / Math.PI + r(-5, 5), 172, 92); }
  for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.2; const [x, y] = polar(C, C, 168, a); body += roll(x, y, (a * 180) / Math.PI + 82 + r(-8, 8), 142, 82); }
  // Qatıq kasası
  body += `<circle cx="509" cy="516" r="124" fill="#140d04" opacity=".6" filter="url(#sh2)"/><g filter="url(#glaze)"><circle cx="${C}" cy="${C}" r="120" fill="#8b2350"/></g><circle cx="${C}" cy="${C}" r="101" fill="#4d0f2a"/><g filter="url(#yog)"><path d="${blob(r, C, C, 98, 97, 0.02, 14)}" fill="#fffaf0"/><path d="M446 512c10 -48 92 -58 104 -12s-66 56 -66 16 38 -22 34 2" fill="none" stroke="#e8dfcd" stroke-width="13" stroke-linecap="round"/></g>`;
  for (let i = 0; i < 16; i++) body += `<circle cx="${f(C + r(-62, 62))}" cy="${f(C + r(-62, 62))}" r="${f(r(2, 4.5))}" fill="#a52b2b" opacity=".85"/>`;
  body += leaf(r, 492, 492, 42, -65, "#5c9a35") + leaf(r, 512, 508, 36, 35, "#437f2a");
  for (let i = 0; i < 26; i++) { const [x, y] = polar(C, C, r.pick([r(205, 225), r(345, 372)]), r(0, TAU)); body += seed(r, x, y, r(10, 14)); }
  return svg(defs, body);
}

export function kabab() {
  const r = rng(83);
  const defs = [
    leafy,
    relief("metal", { blur: 7, freq: 0.035, noise: 0.42, scale: 10, gloss: 0.5, shine: 16, seed: 7 }),
    relief("bread", { blur: 9, freq: 0.016, noise: 0.75, scale: 15, gloss: 0.14, seed: 21 }),
    relief("meat", { blur: 12, freq: 0.04, noise: 0.85, scale: 24, gloss: 0.5, shine: 14, seed: 6 }),
    relief("veg", { blur: 11, freq: 0.02, noise: 0.3, scale: 18, gloss: 0.6, shine: 24, seed: 2 }),
    radial("tray", [[0, "#b8693a"], [0.75, "#a85a2c"], [0.85, "#7d3b18"], [1, "#d08a55"]]),
    linear("steel", [[0, "#f4f4f2"], [0.5, "#a9acae"], [1, "#54585b"]]),
    radial("tom", [[0, "#f2583a"], [0.75, "#d1301d"], [1, "#8d150e"]]),
  ].join("");
  let body = `<g filter="url(#metal)"><circle cx="${C}" cy="${C}" r="488" fill="url(#tray)"/></g>${ring(470, "#5a2508", 5, 0.6)}${ring(431, "#f0b98a", 3, 0.6)}`;
  for (let i = 0; i < 40; i++) body += `<g transform="rotate(${i * 9} ${C} ${C}) translate(${C} 50)"><path d="M0 -13L10 0L0 13L-10 0Z" fill="none" stroke="#5a2508" stroke-width="3" opacity=".65"/></g>`;
  let spots = "";
  for (let i = 0; i < 90; i++) { const [x, y] = polar(C, C, Math.sqrt(r()) * 395, r(0, TAU)); const s = r(6, 24); spots += `<path d="${blob(r, x, y, s, s * r(0.6, 1), 0.3)}" fill="${r.pick(["#a25a20", "#c3843f", "#7c3d12"])}" opacity="${f(r(0.3, 0.7))}" filter="url(#b3)"/>`; }
  body += piece(blob(r, C, C, 412, 404, 0.045, 17), "#f0d6a4", "bread", { extra: spots, dx: 8, dy: 14 });
  // Soğan halqaları
  for (let i = 0; i < 15; i++) {
    const [x, y] = polar(C, C, r(265, 345), r.pick([r(0.35, 1.3), r(3.5, 4.4)]));
    const s = r(28, 50);
    body += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r(0, 180))}) scale(1 .78)" fill="none"><circle cx="4" cy="8" r="${f(s)}" stroke="#2a1206" stroke-width="11" opacity=".35" filter="url(#b3)"/><circle r="${f(s)}" stroke="#f6e9f1" stroke-width="12"/><circle r="${f(s + 5)}" stroke="#a23a78" stroke-width="4"/><circle r="${f(s - 1)}" stroke="#e2bdd3" stroke-width="2"/></g>`;
  }
  const tomato = (x, y, s) => {
    let c = "";
    for (let k = -2; k <= 2; k++) c += `<path d="M${f(x - s)} ${f(y + k * s * 0.36)}q${f(s)} ${f(r(-14, 14))} ${f(s * 2)} ${f(r(-8, 8))}" stroke="#2c0b05" stroke-width="${f(r(6, 11))}" opacity=".6" fill="none" filter="url(#b3)"/>`;
    return piece(blob(r, x, y, s, s * 0.95, 0.05, 9), "url(#tom)", "veg", { extra: c, dx: 9, dy: 14, shade: 0.5 });
  };
  body += tomato(262, 262, 74) + tomato(738, 742, 78) + tomato(640, 826, 60);
  body += piece("M150 560C200 520 250 610 330 690C390 750 400 800 372 812C330 822 250 760 200 690C165 640 120 600 150 560Z", "#5d8a2c", "veg", { extra: `<path d="M180 590q90 70 170 190" stroke="#1d2a08" stroke-width="11" opacity=".55" fill="none" filter="url(#b3)"/><path d="M230 620l-26 34M286 684l-32 32M330 742l-30 26" stroke="#1d2a08" stroke-width="12" opacity=".6" filter="url(#b3)"/>` });
  // Şişlər
  for (let s = -1; s <= 1; s++) {
    let g = `<path d="M-478 6H478" stroke="#140803" stroke-width="16" opacity=".45" filter="url(#sh)" transform="translate(6 16)"/><path d="M-470 -8H430L478 0L430 8H-470Z" fill="url(#steel)"/><path d="M-476 0c-30 -30 -56 4 -30 14s34 -8 30 -14" fill="none" stroke="#d9dbdb" stroke-width="8"/>`;
    for (let k = 0; k < 7; k++) {
      const x = -318 + k * 106 + r(-4, 4);
      const fat = k % 3 === 1;
      const w = fat ? 36 : r(57, 64), h = fat ? r(44, 50) : r(56, 66);
      let m = "";
      for (let q = 0; q < 9; q++) { const z = r(8, 26); m += `<path d="${blob(r, x + r(-w, w) * 0.8, r(-h, h) * 0.8, z, z * r(0.4, 0.9), 0.35)}" fill="${fat ? r.pick(["#a3540f", "#7a3408"]) : r.pick(["#240a03", "#3a1206", "#c2652a", "#1b0702"])}" opacity="${f(r(0.4, 0.8))}" filter="url(#b3)"/>`; }
      g += piece(smooth([[x - w, -h * r(0.55, 0.8)], [x - w * 0.2, -h * r(0.92, 1.08)], [x + w * 0.85, -h * r(0.75, 0.95)], [x + w * r(0.95, 1.1), 0], [x + w * 0.8, h * r(0.7, 0.95)], [x - w * 0.1, h * r(0.95, 1.08)], [x - w * 0.92, h * r(0.6, 0.85)], [x - w * 1.02, 0]]), fat ? "#e9b566" : r.pick(["#8f4119", "#7c3412", "#a04d20"]), "meat", { extra: m, dx: 8, dy: 13, shade: 0.6 });
    }
    body += `<g transform="translate(${C + s * 100} ${C + s * 100}) rotate(-45) scale(${s ? 0.86 : 0.98} .98)">${g}</g>`;
  }
  for (let i = 0; i < 150; i++) { const [x, y] = polar(C, C, Math.sqrt(r()) * 380, r(0, TAU)); body += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r(1.4, 3.8))}" fill="${r.pick(["#8f1f33", "#6d1224", "#b23249"])}" opacity=".85"/>`; }
  for (let i = 0; i < 13; i++) { const [x, y] = polar(C, C, r(190, 360), r(0, TAU)); body += leaf(r, x, y, r(25, 40), r(0, 360), r.pick(["#5c9a35", "#437f2a", "#6fae42"])); }
  return svg(defs, body);
}

export function paxlava() {
  const r = rng(140);
  const defs = [
    relief("metal", { blur: 6, freq: 0.05, noise: 0.28, scale: 9, gloss: 0.55, shine: 18, seed: 7 }),
    relief("pastry", { blur: 11, freq: 0.05, noise: 0.42, scale: 21, gloss: 0.62, shine: 18, seed: 15 }),
    relief("nutty", { blur: 6, freq: 0.055, noise: 0.95, scale: 15, gloss: 0.3, seed: 3 }),
    relief("glass", { blur: 5, freq: 0.01, noise: 0.03, scale: 9, gloss: 0.6, shine: 34 }),
    radial("tray", [[0, "#8f959c"], [0.8, "#aeb5bc"], [0.845, "#5e656d"], [0.87, "#e3e8ec"], [1, "#a5adb5"]]),
    linear("gold", [[0, "#f9c65a"], [0.5, "#e8992b"], [1, "#b96410"]]),
    linear("gold2", [[0, "#ffd77a"], [0.55, "#f0a939"], [1, "#c87318"]]),
    radial("tea", [[0, "#e0651a"], [0.6, "#b63c0c"], [1, "#6a1804"]]),
    `<clipPath id="in"><circle cx="${C}" cy="${C}" r="404"/></clipPath>`,
  ].join("");
  let body = `<g filter="url(#metal)"><circle cx="${C}" cy="${C}" r="488" fill="url(#tray)"/></g>${ring(478, "#fff", 3, 0.6)}`;
  for (let i = 0; i < 36; i++) body += `<g transform="rotate(${i * 10} ${C} ${C}) translate(${C} 54)" fill="none" stroke="#2b4a78" stroke-width="4.5" stroke-linecap="round"><path d="M0 -17C17 -9 17 11 0 17C-11 11 -9 -3 1 -3"/><circle cx="38" cy="4" r="3.4" fill="#2b4a78" stroke="none"/></g>`;
  body += `<circle cx="${C}" cy="${C}" r="410" fill="#5b2d0a"/>`;
  const W = 74, H = 112;
  let cells = "";
  for (let row = -8; row <= 8; row++) for (let col = -7; col <= 7; col++) {
    const x = C + col * W * 2 + (row & 1 ? W : 0);
    const y = C + row * H;
    if (Math.hypot(x - C, y - C) > 520) continue;
    const w = W - 7, h = H - 9;
    const d = `M${f(x)} ${f(y - h)}Q${f(x + 6)} ${f(y - h + 6)} ${f(x + w)} ${f(y)}Q${f(x + 6)} ${f(y + h - 6)} ${f(x)} ${f(y + h)}Q${f(x - 6)} ${f(y + h - 6)} ${f(x - w)} ${f(y)}Q${f(x - 6)} ${f(y - h + 6)} ${f(x)} ${f(y - h)}Z`;
    let lay = "";
    for (const k of [0.9, 0.8]) lay += `<path d="M${f(x)} ${f(y - h * k)}L${f(x + w * k)} ${f(y)}L${f(x)} ${f(y + h * k)}L${f(x - w * k)} ${f(y)}Z" fill="none" stroke="${k > 0.85 ? "#8d4508" : "#ffe1a0"}" stroke-width="2.6" opacity=".5"/>`;
    for (let q = 0; q < 5; q++) lay += `<path d="${blob(r, x + r(-34, 34), y + r(-54, 54), r(8, 22), r(6, 15), 0.3)}" fill="#a14d08" opacity="${f(r(0.16, 0.42))}" filter="url(#b3)"/>`;
    cells += piece(d, r.pick(["url(#gold)", "url(#gold2)"]), "pastry", { dx: 3, dy: 7, shade: 0.55, extra: lay });
    // Qoz ləpəsi
    const nd = smooth(Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU; const k = i % 2 ? 0.84 : 1.08; return [x + Math.cos(a) * 25 * k, y + Math.sin(a) * 31 * k]; }));
    cells += piece(nd, r.pick(["#b8793b", "#a5682e", "#c78a4a"]), "nutty", { dx: 4, dy: 7, shade: 0.55, extra: `<path d="M${f(x)} ${f(y - 27)}Q${f(x + 5)} ${f(y)} ${f(x)} ${f(y + 27)}M${f(x - 4)} ${f(y - 12)}q-10 -4 -16 2M${f(x - 3)} ${f(y + 8)}q-9 -3 -14 5M${f(x + 5)} ${f(y - 8)}q9 -6 14 1M${f(x + 4)} ${f(y + 11)}q8 -4 12 3" stroke="#5d2f0c" stroke-width="3.4" fill="none" opacity=".75"/>` });
    for (let q = 0; q < 9; q++) cells += `<rect x="${f(x + r(-40, 40))}" y="${f(y + r(-66, 66))}" width="${f(r(3, 6))}" height="${f(r(3, 6))}" transform="rotate(${f(r(0, 90))} ${f(x)} ${f(y)})" fill="${r.pick(["#86a63c", "#6b8a2a", "#a5c052"])}"/>`;
  }
  body += `<g clip-path="url(#in)">${cells}</g>${ring(404, "#2a1204", 10, 0.5, 'filter="url(#b3)"')}`;
  // Armudu stəkanda çay
  const tx = 716, ty = 728;
  body += `<circle cx="${tx + 12}" cy="${ty + 20}" r="150" fill="#1a0b02" opacity=".65" filter="url(#sh2)"/><g filter="url(#glass)"><circle cx="${tx}" cy="${ty}" r="146" fill="#f7f8f6"/></g><circle cx="${tx}" cy="${ty}" r="134" fill="none" stroke="#2b4a78" stroke-width="6"/><circle cx="${tx}" cy="${ty}" r="122" fill="none" stroke="#d8a544" stroke-width="3"/>`;
  for (let i = 0; i < 16; i++) body += `<g transform="rotate(${i * 22.5} ${tx} ${ty}) translate(${tx} ${ty - 109})"><path d="M0 -8L6 0L0 8L-6 0Z" fill="#b22a3c"/></g>`;
  body += `<circle cx="${tx + 8}" cy="${ty + 13}" r="82" fill="#10202f" opacity=".4" filter="url(#sh)"/><g filter="url(#glass)"><circle cx="${tx}" cy="${ty}" r="80" fill="#eef4f5"/></g><circle cx="${tx}" cy="${ty}" r="70" fill="url(#tea)"/><path d="M${tx - 48} ${ty - 28}A56 56 0 0 1 ${tx - 4} ${ty - 56}" stroke="#ffe6c2" stroke-width="8" stroke-linecap="round" fill="none" opacity=".8"/><path d="M${tx + 36} ${ty + 42}A56 56 0 0 0 ${tx + 53} ${ty + 16}" stroke="#ffc38a" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>`;
  return svg(defs, body);
}
