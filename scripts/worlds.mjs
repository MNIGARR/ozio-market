// Hər yeməyin mənzərəsi: far və mid qablın arxasında, near isə önündə dayanır.
import { rng, f, TAU, polar, blob, soft, radial, linear } from "./art-kit.mjs";

const W = 3200, H = 1000;
const svg = (defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${soft("b2", 2)}${soft("b6", 6)}${soft("b20", 20)}${soft("b50", 50)}${defs}</defs>${body}</svg>`;

/** Sinus dalğalarından üfüq xətti; sharp > 0 olduqda zirvələr itiləşir. */
function ridge(seed, base, amp, { waves = 4, freq = 1, sharp = 0, jag = 0 } = {}) {
  const r = rng(seed);
  const parts = Array.from({ length: waves }, (_, i) => ({ k: ((i + 1) * freq * TAU) / W, p: r(0, TAU), a: 1 / (i + 1) }));
  const sum = parts.reduce((s, p) => s + p.a, 0);
  const noise = Array.from({ length: 420 }, () => r(-1, 1));
  return (x) => {
    let y = 0;
    for (const { k, p, a } of parts) y += a * (sharp ? 1 - 2 * Math.abs(Math.sin(k * x + p)) ** (1 - sharp * 0.35) : Math.sin(k * x + p));
    const i = x / 8;
    const n = noise[((Math.floor(i) % 420) + 420) % 420] * (1 - (i % 1)) + noise[((Math.floor(i) + 1) % 420 + 420) % 420] * (i % 1);
    return base - (y / sum) * amp + n * jag;
  };
}
const area = (fn, step = 8) => {
  let d = `M0 ${H}`;
  for (let x = 0; x <= W; x += step) d += `L${x} ${f(fn(x))}`;
  return `${d}L${W} ${H}Z`;
};

/** Süni relyef: küyün üzərinə maili işıq salıb qaya və ot toxuması verir. */
const rock = (id, fx, fy, scale, seed, az = 215, amb = 0.42) => `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${fx} ${fy}" numOctaves="5" seed="${seed}"/><feDiffuseLighting surfaceScale="${scale}" diffuseConstant="1.1" lighting-color="#fff" result="d"><feDistantLight azimuth="${az}" elevation="42"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="${f((1 - amb) / 0.74)}" k2="${amb}" k3="0" k4="0"/><feComposite in2="SourceAlpha" operator="in"/></filter>`;

const poplar = (r, x, y, h, color) => {
  const w = h * r(0.1, 0.14);
  return `<path d="M${f(x)} ${f(y + 4)}C${f(x - w * 1.5)} ${f(y - h * 0.25)} ${f(x - w)} ${f(y - h * 0.75)} ${f(x)} ${f(y - h)}C${f(x + w)} ${f(y - h * 0.75)} ${f(x + w * 1.5)} ${f(y - h * 0.25)} ${f(x)} ${f(y + 4)}Z" fill="${color}"/>`;
};
const blades = (r, fn, n, hMin, hMax, colors, lean = 14) => {
  let s = "";
  for (let i = 0; i < n; i++) { const x = r(-10, W); const y = fn(Math.max(0, Math.min(W, x))) + r(0, 16); const h = r(hMin, hMax); const l = r(-lean, lean); s += `<path d="M${f(x)} ${f(y + 10)}Q${f(x + l * 0.2)} ${f(y - h * 0.6)} ${f(x + l)} ${f(y - h)}L${f(x + r(4, 7))} ${f(y + 10)}Z" fill="${r.pick(colors)}"/>`; }
  return s;
};

const layers = {};

// 1. Səhər, Lahıc dağları -------------------------------------------------
layers["qutab-far"] = () => {
  const a = ridge(3, 330, 210, { waves: 5, freq: 2.2, sharp: 1, jag: 7 });
  const b = ridge(8, 500, 130, { waves: 5, freq: 3, sharp: 1, jag: 6 });
  let snow = `M0 0`;
  for (let x = 0; x <= W; x += 8) snow += `L${x} ${f(a(x) - 6)}`;
  for (let x = W; x >= 0; x -= 14) snow += `L${x} ${f(Math.max(a(x) - 6, 262 + Math.sin(x / 27) * 24 + Math.sin(x / 71) * 34))}`;
  return svg(rock("r1", 0.006, 0.013, 24, 4, 215, 0.55) + rock("r2", 0.007, 0.013, 20, 9, 215, 0.6) + linear("g1", [[0, "#7fb0bb"], [0.6, "#a5cbcb"], [1, "#d5e6d6"]]) + linear("g2", [[0, "#5b9a9b"], [1, "#a9cfae"]]),
    `<g filter="url(#r1)"><path d="${area(a)}" fill="url(#g1)"/><path d="${snow}Z" fill="#fdfaf2"/></g><g filter="url(#r2)"><path d="${area(b)}" fill="url(#g2)"/></g>`);
};
layers["qutab-mid"] = () => {
  const r = rng(5);
  const a = ridge(14, 610, 62, { waves: 3, freq: 1.4 });
  const b = ridge(22, 715, 42, { waves: 3, freq: 1.8 });
  let trees = "", town = "";
  for (let i = 0; i < 70; i++) { const x = r.pick([r(0, 700), r(2300, W), r(1500, 1800)]); trees += poplar(r, x, a(x) + r(4, 40), r(56, 112), r.pick(["#2f7a4e", "#38895a", "#276b45"])); }
  const houses = Array.from({ length: 30 }, () => { const x = r(780, 1420); return [x, b(x) + r(-62, 16)]; }).sort((p, q) => p[1] - q[1]);
  for (const [x, y] of houses) {
    const w = r(42, 74), h = r(32, 52);
    town += `<path d="M${f(x)} ${f(y)}h${f(w)}v${f(-h)}h${f(-w)}Z" fill="${r.pick(["#e9dcc0", "#d9c6a2", "#f3ead6", "#cdb68f"])}"/><path d="M${f(x + w * 0.68)} ${f(y)}h${f(w * 0.32)}v${f(-h)}h${f(-w * 0.32)}Z" fill="#7a5a3a" opacity=".35"/><path d="M${f(x - 5)} ${f(y - h)}L${f(x + w * 0.3)} ${f(y - h - 21)}H${f(x + w * 0.78)}L${f(x + w + 5)} ${f(y - h)}Z" fill="${r.pick(["#c4552f", "#a9432a", "#d0693a"])}"/>`;
    for (let k = 0; k < 2; k++) town += `<rect x="${f(x + 8 + k * w * 0.4)}" y="${f(y - h * 0.66)}" width="9" height="13" rx="4" fill="#42546a"/>`;
  }
  return svg(rock("r1", 0.004, 0.02, 26, 6, 230, 0.55) + linear("g1", [[0, "#6fb866"], [1, "#4d9c57"]]) + linear("g2", [[0, "#8ecb62"], [1, "#4f9f4e"]]),
    `<g filter="url(#r1)"><path d="${area(a)}" fill="url(#g1)"/></g>${trees}<g filter="url(#r1)"><path d="${area(b)}" fill="url(#g2)"/></g>${town}`);
};
layers["qutab-near"] = () => {
  const r = rng(6);
  const a = ridge(31, 800, 34, { waves: 3, freq: 1.2 });
  let fl = "";
  for (let i = 0; i < 120; i++) { const x = r(0, W), y = a(x) + r(-26, 62), s = r(8, 17); fl += `<path d="M${f(x)} ${f(y)}q${f(r(-6, 6))} 22 ${f(r(-4, 4))} 46" stroke="#1c5a38" stroke-width="3" fill="none"/><path d="${blob(r, x, y, s, s * 0.78, 0.16, 6)}" fill="${r.pick(["#e8432f", "#f2613f", "#d5321f", "#fbd34d", "#fff6e6"])}"/><circle cx="${f(x)}" cy="${f(y + 1)}" r="${f(s * 0.26)}" fill="#2a1a14"/>`; }
  return svg(linear("g1", [[0, "#2f8450"], [0.32, "#17583a"], [1, "#0d3b2a"]]),
    `${blades(r, a, 900, 22, 62, ["#3c9457", "#2f8450", "#54a85c", "#256f45"])}<path d="${area(a)}" fill="url(#g1)"/>${fl}`);
};

// 2. Günorta, Şirvan düzü -------------------------------------------------
layers["plov-far"] = () => {
  const a = ridge(41, 520, 60, { waves: 4, freq: 1.6, sharp: 0.6, jag: 3 });
  const b = ridge(47, 600, 40, { waves: 3, freq: 1.3 });
  return svg(rock("r1", 0.005, 0.02, 26, 3, 230, 0.6) + linear("g1", [[0, "#e7a04a"], [1, "#f6c878"]]) + linear("g2", [[0, "#dd8c2e"], [1, "#f2b450"]]),
    `<g filter="url(#r1)"><path d="${area(a)}" fill="url(#g1)"/><path d="${area(b)}" fill="url(#g2)"/></g>`);
};
layers["plov-mid"] = () => {
  const r = rng(9);
  const a = ridge(53, 680, 26, { waves: 2, freq: 1.1 });
  let rows = "", trees = "";
  for (let i = -46; i <= 46; i++) rows += `<path d="M${1600 + i * 34} 660Q${1600 + i * 70} 780 ${1600 + i * 170} 1000" stroke="${i % 2 ? "#a85c12" : "#ffd766"}" stroke-width="${i % 2 ? 11 : 7}" opacity="${i % 2 ? 0.5 : 0.65}" fill="none"/>`;
  for (let i = 0; i < 26; i++) { const x = r.pick([r(60, 760), r(2240, 3080)]); trees += poplar(r, x, a(x) + 8, r(72, 150), r.pick(["#8a5a17", "#a06a1d", "#75490f"])); }
  for (const x of [1010, 2150]) { trees += `<path d="M${x} ${f(a(x) + 6)}q-5 -44 2 -88" stroke="#6b3d0c" stroke-width="11" fill="none"/>`; for (let k = 0; k < 12; k++) trees += `<path d="${blob(r, x + r(-52, 52), a(x) - 104 + r(-30, 26), r(26, 42), r(20, 32), 0.18)}" fill="${r.pick(["#8a5a17", "#a06a1d", "#b87d24"])}"/>`; }
  return svg(`<clipPath id="c"><path d="${area(a)}"/></clipPath>` + linear("g1", [[0, "#f0ac34"], [1, "#d27d17"]]), `${trees}<path d="${area(a)}" fill="url(#g1)"/><g clip-path="url(#c)">${rows}</g>`);
};
layers["plov-near"] = () => {
  const r = rng(10);
  const a = ridge(61, 815, 26, { waves: 3, freq: 1.3 });
  let ears = "";
  for (let i = 0; i < 330; i++) {
    const x = r(0, W), h = r(60, 175), l = r(-26, 34), y = a(x) + 24;
    const tx = x + l, ty = y - h;
    const c = r.pick(["#c97d17", "#e29a28", "#a9630f", "#f0b340", "#8a4c0a"]);
    ears += `<path d="M${f(x)} ${f(y + 30)}Q${f(x + l * 0.2)} ${f(y - h * 0.5)} ${f(tx)} ${f(ty)}" stroke="${c}" stroke-width="4" fill="none"/>`;
    const ang = Math.atan2(-h, l * 1.8);
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { const [px, py] = polar(tx, ty, k * 10, ang); const [qx, qy] = polar(px, py, 17, ang + s * 0.5); ears += `<path d="M${f(px)} ${f(py)}Q${f((px + qx) / 2 + s * 4)} ${f((py + qy) / 2)} ${f(qx)} ${f(qy)}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>`; }
  }
  return svg(linear("g1", [[0, "#9a5510"], [0.3, "#6b3508"], [1, "#421e05"]]), `${ears}<path d="${area(a)}" fill="url(#g1)"/>${blades(r, a, 420, 18, 52, ["#9a5510", "#83470b", "#b56c18"])}`);
};

// 3. Axşamüstü, Şamaxı üzümlükləri ---------------------------------------
layers["dolma-far"] = () => {
  const a = ridge(71, 400, 130, { waves: 5, freq: 1.7, sharp: 0.8, jag: 5 });
  const b = ridge(77, 540, 80, { waves: 4, freq: 2, sharp: 0.4, jag: 3 });
  return svg(rock("r1", 0.006, 0.014, 20, 12, 320, 0.6) + linear("g1", [[0, "#a8637f"], [1, "#eba58f"]]) + linear("g2", [[0, "#8a4a6d"], [1, "#d98a80"]]),
    `<g filter="url(#r1)"><path d="${area(a)}" fill="url(#g1)"/></g><g filter="url(#r1)"><path d="${area(b)}" fill="url(#g2)"/></g>`);
};
layers["dolma-mid"] = () => {
  const r = rng(15);
  const hills = [ridge(83, 640, 48, { waves: 3, freq: 1.3 }), ridge(89, 730, 34, { waves: 3, freq: 1.7 })];
  let body = "", defs = "";
  hills.forEach((fn, h) => {
    defs += `<clipPath id="c${h}"><path d="${area(fn)}"/></clipPath>`;
    let rows = "";
    for (let row = 0; row < 15; row++) {
      const dy = 16 + row * (11 + h * 5) + row * row * 0.8;
      const s = 8 + row * 1.5 + h * 3;
      for (let x = -20; x < W + 20; x += s * 1.55) { const y = fn(Math.max(0, Math.min(W, x))) + dy + (x - 1600) * 0.012 * (h ? -1 : 1) * row * 0.35; rows += `<ellipse cx="${f(x + r(-3, 3))}" cy="${f(y + s * 0.5)}" rx="${f(s)}" ry="${f(s * 0.42)}" fill="#3a1a35" opacity=".5"/><circle cx="${f(x + r(-3, 3))}" cy="${f(y)}" r="${f(s * r(0.6, 0.85))}" fill="${r.pick(["#6f7a34", "#7f8a3c", "#5a6630", "#93973f", "#a8893c"])}"/>`; }
    }
    body += `<path d="${area(fn)}" fill="url(#g${h})"/><g clip-path="url(#c${h})">${rows}</g>`;
  });
  return svg(defs + linear("g0", [[0, "#b9774f"], [1, "#8b4d4b"]]) + linear("g1", [[0, "#a3624a"], [1, "#6d3645"]]), body);
};
function vineLeaf(r, x, y, s, color, rot = r(0, 360)) {
  const pts = [[0, -1], [0.24, -0.5], [0.78, -0.62], [0.62, -0.12], [0.95, 0.3], [0.42, 0.36], [0.3, 0.78], [0, 0.5], [-0.3, 0.78], [-0.42, 0.36], [-0.95, 0.3], [-0.62, -0.12], [-0.78, -0.62], [-0.24, -0.5]];
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})"><path d="M${pts.map((p) => p.join(" ")).join("L")}Z" fill="${color}" stroke="${color}" stroke-width=".12" stroke-linejoin="round"/><path d="M0 .5L0 -.8M0 .4L.62 -.45M0 .4L-.62 -.45M0 .42L.72 .22M0 .42L-.72 .22" stroke="#f0d9a0" stroke-width=".045" opacity=".45" fill="none"/></g>`;
}
layers["dolma-near"] = () => {
  const r = rng(16);
  const a = ridge(97, 830, 26, { waves: 3, freq: 1.4 });
  let v = "";
  for (let i = 0; i < 520; i++) { const x = r(0, W); v += vineLeaf(r, x, a(x) + r(-44, 50), r(20, 42), r.pick(["#3c4a22", "#4f5d28", "#2d3a1e", "#667031", "#7a4a2c", "#5b2740"])); }
  for (let i = 0; i < 34; i++) {
    const x = r(0, W), y = a(x) + r(-34, 22);
    for (let row = 0; row < 7; row++) for (let k = 0; k < 6 - row * 0.8; k++) { const gx = x + (k - (5 - row * 0.8) / 2) * 15 + r(-2, 2), gy = y + row * 13; v += `<circle cx="${f(gx)}" cy="${f(gy)}" r="9.5" fill="${r.pick(["#5a2154", "#47184a", "#6f2f63"])}"/><circle cx="${f(gx - 3)}" cy="${f(gy - 3)}" r="2.6" fill="#e9b7cf" opacity=".6"/>`; }
  }
  return svg(linear("g1", [[0, "#3a1f33"], [1, "#22101f"]]), `${v}<path d="${area((x) => a(x) + 46)}" fill="url(#g1)"/>`);
};

// 4. Axşam, Yanardağ ------------------------------------------------------
layers["kabab-far"] = () => {
  const a = ridge(101, 470, 100, { waves: 4, freq: 1.5, sharp: 0.7, jag: 4 });
  const b = ridge(107, 580, 60, { waves: 4, freq: 1.8, sharp: 0.3, jag: 3 });
  return svg(rock("r1", 0.006, 0.015, 40, 18, 90) + linear("g1", [[0, "#4b1d20"], [1, "#a5401f"]]) + linear("g2", [[0, "#34141a"], [1, "#7e2c1a"]]),
    `<g filter="url(#r1)"><path d="${area(a)}" fill="url(#g1)"/></g><g filter="url(#r1)"><path d="${area(b)}" fill="url(#g2)"/></g>`);
};
layers["kabab-mid"] = () => {
  const r = rng(19);
  const a = ridge(113, 650, 46, { waves: 3, freq: 1.2, jag: 3 });
  const flame = (x, y, h, w) => { const l = r(-0.3, 0.3) * w; return `M${f(x - w)} ${f(y)}C${f(x - w * 1.2)} ${f(y - h * 0.4)} ${f(x - w * 0.2 + l)} ${f(y - h * 0.5)} ${f(x + l)} ${f(y - h)}C${f(x + w * 0.4 + l)} ${f(y - h * 0.55)} ${f(x + w * 1.2)} ${f(y - h * 0.35)} ${f(x + w)} ${f(y)}Z`; };
  const fire = [["#e2360c", 1, 1], ["#ff7a14", 0.74, 0.78], ["#ffc531", 0.5, 0.56], ["#fff3bd", 0.27, 0.32]];
  const spots = Array.from({ length: 105 }, () => { const x = r.pick([r(120, 1300), r(1900, 3080), r(300, 2900)]); return { x, y: 826 + Math.sin(x / 190) * 17 + r(-7, 9), h: r(46, 160), w: r(14, 32), s: r(1, 1e6) }; });
  let body = `<g filter="url(#r1)"><path d="${area(a)}" fill="url(#g1)"/></g><path d="M0 850Q800 620 1600 700T3200 850Z" fill="#ff6a12" opacity=".42" filter="url(#b50)"/>`;
  for (const [c, kh, kw] of fire) body += `<g fill="${c}" filter="url(#b2)">${spots.map((s) => `<path d="${flame(s.x, s.y, s.h * kh, s.w * kw)}"/>`).join("")}</g>`;
  return svg(rock("r1", 0.012, 0.02, 44, 23, 90, 0.3) + linear("g1", [[0, "#3a1614"], [0.5, "#8f3514"], [1, "#d85a14"]]), body);
};
layers["kabab-near"] = () => {
  const r = rng(20);
  const a = ridge(127, 838, 20, { waves: 4, freq: 2, jag: 4 });
  let c = "";
  for (let i = 0; i < 280; i++) { const x = r(0, W), y = a(x) + r(-12, 56), s = r(20, 48); const hot = y < a(x) + 26; c += `<path d="${blob(r, x, y + 3, s * 1.06, s * 0.74, 0.16, 7)}" fill="${hot ? r.pick(["#ff6a12", "#ff9427", "#e2400c"]) : "#7a1f08"}" opacity=".9"/><path d="${blob(r, x, y + 7, s, s * 0.68, 0.18, 7)}" fill="${r.pick(["#241013", "#31161a", "#1a0b0e", "#3d1c1a"])}"/>`; }
  return svg(linear("g1", [[0, "#1f0c0f"], [1, "#120609"]]) + rock("r1", 0.03, 0.04, 20, 8, 90, 0.4), `<path d="M0 ${H}V800H${W}V${H}Z" fill="#ff5a0c" opacity=".35" filter="url(#b20)"/><g filter="url(#r1)">${c}</g><path d="${area((x) => a(x) + 56)}" fill="url(#g1)"/>`);
};

// 5. Gecə, Xəzər sahili ---------------------------------------------------
layers["paxlava-far"] = () => {
  const r = rng(23);
  const a = ridge(131, 610, 34, { waves: 3, freq: 1.2 });
  let t = "";
  const win = (x, y, w, h, n) => { let s = ""; for (let i = 0; i < n; i++) s += `<rect x="${f(x + r(6, w - 12))}" y="${f(y + r(8, h - 14))}" width="6" height="9" rx="3" fill="${r.pick(["#ffd277", "#ffb84a", "#ffe6ad"])}" opacity="${f(r(0.6, 1))}"/>`; return s; };
  for (let i = 0; i < 120; i++) { const x = r(-20, W), w = r(44, 100), h = r(46, 130); const y = 720 - h; t += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h + 30)}" fill="${r.pick(["#1d3a69", "#234577", "#18315b", "#2a4f83"])}"/><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="5" fill="#4a75a8" opacity=".7"/>${win(x, y, w, h, 4)}`; }
  const dome = (x, y, s) => `<rect x="${x - s}" y="${y}" width="${s * 2}" height="${730 - y}" fill="#152c54"/><path d="M${x - s * 0.86} ${y}C${x - s} ${y - s * 0.9} ${x - s * 0.2} ${y - s * 1.1} ${x} ${y - s * 1.4}C${x + s * 0.2} ${y - s * 1.1} ${x + s} ${y - s * 0.9} ${x + s * 0.86} ${y}Z" fill="#2f5c91"/><path d="M${x} ${y - s * 1.4}v${-s * 0.4}" stroke="#ffd277" stroke-width="4"/>`;
  const minaret = (x, y, w) => `<path d="M${x - w} 730L${x - w * 0.8} ${y}H${x + w * 0.8}L${x + w} 730Z" fill="#1a3562"/><rect x="${x - w * 1.35}" y="${y - 12}" width="${w * 2.7}" height="20" fill="#3b689b"/><rect x="${x - w * 0.6}" y="${y - 54}" width="${w * 1.2}" height="44" fill="#1a3562"/><path d="M${x - w * 0.8} ${y - 54}Q${x} ${y - 100} ${x} ${y - 118}Q${x} ${y - 100} ${x + w * 0.8} ${y - 54}Z" fill="#2f5c91"/>`;
  // Qız qalası: silindrik gövdə, üfüqi daş qatları və yan çıxıntı
  let tower = `<path d="M560 735V395Q640 372 720 395V735Z" fill="url(#tw)"/><path d="M712 735V408L772 420V735Z" fill="#132850"/>`;
  for (let y = 420; y < 720; y += 13) tower += `<path d="M560 ${y}Q640 ${y - 15} 720 ${y}" stroke="#0f2448" stroke-width="3.4" opacity=".55" fill="none"/>`;
  tower += `<path d="M560 395Q640 372 720 395Q640 414 560 395Z" fill="#6d95bf"/>`;
  for (const [x, y] of [[632, 470], [660, 560], [610, 640]]) tower += `<path d="M${x} ${y}v-20q8 -12 16 0v20Z" fill="#ffc75e"/>`;
  return svg(linear("g1", [[0, "#27497d"], [1, "#1b3765"]]) + linear("tw", [[0, "#5f8bb8"], [0.35, "#3c6799"], [1, "#1c3967"]], 'x1="0" y1="0" x2="1" y2="0"'),
    `<path d="${area(a)}" fill="url(#g1)"/>${t}${dome(1010, 590, 66)}${dome(1130, 620, 44)}${minaret(910, 452, 21)}${minaret(2560, 470, 21)}${dome(2440, 600, 60)}${tower}`);
};
layers["paxlava-mid"] = () => {
  const r = rng(24);
  let w = "";
  for (let i = 0; i < 900; i++) { const y = 724 + r() ** 1.5 * 270; const k = (y - 700) / 300; const x = r(0, W); w += `<rect x="${f(x)}" y="${f(y)}" width="${f(r(26, 120) * (0.5 + k))}" height="${f(2 + k * 4)}" rx="2" fill="${r.pick(["#3a6ca3", "#5a8fc2", "#16305c", "#0f264c"])}" opacity="${f(r(0.3, 0.75))}"/>`; }
  for (let i = 0; i < 260; i++) { const y = 726 + r() ** 1.3 * 250; const src = r.pick([640, 1010, 1300, 910, 2440, 2560, 1900, 300, 2900]); const sp = 14 + (y - 720) * 0.2; w += `<rect x="${f(src + r(-sp, sp) - 16)}" y="${f(y)}" width="${f(r(14, 48))}" height="4" rx="2" fill="#ffc765" opacity="${f(r(0.3, 0.8))}"/>`; }
  for (let i = 0; i < 260; i++) { const y = 726 + r() ** 1.2 * 260; const sp = 60 + (y - 720) * 0.9; w += `<rect x="${f(2020 + r(-sp, sp) - 30)}" y="${f(y)}" width="${f(r(30, 100))}" height="4.5" rx="2" fill="#dcecff" opacity="${f(r(0.25, 0.7))}"/>`; }
  return svg(linear("g1", [[0, "#2b568c"], [0.4, "#17335f"], [1, "#0b1d3d"]]), `<rect y="718" width="${W}" height="${H - 718}" fill="url(#g1)"/>${w}`);
};
layers["paxlava-near"] = () => {
  const r = rng(25);
  let b = `<rect y="880" width="${W}" height="120" fill="url(#g1)"/><rect y="872" width="${W}" height="20" fill="#3c5f8f"/><rect y="786" width="${W}" height="15" rx="4" fill="#2b4a78"/>`;
  for (let x = 12; x < W; x += 46) b += `<path d="M${x} 801C${x - 14} 826 ${x + 16} 832 ${x + 11} 874H${x + 21}C${x + 16} 832 ${x + 46} 826 ${x + 32} 801Z" fill="#233f6b"/>`;
  for (let x = 420; x < W; x += 590) b += `<circle cx="${x}" cy="640" r="125" fill="url(#lamp)"/><path d="M${x} 880V668" stroke="#16294a" stroke-width="13"/><path d="M${x - 17} 880L${x} 824L${x + 17} 880Z" fill="#16294a"/><path d="M${x - 21} 668L${x - 14} 622H${x + 14}L${x + 21} 668Z" fill="#ffe3a1"/><path d="M${x - 23} 622L${x} 596L${x + 23} 622Z" fill="#16294a"/>`;
  for (let k = 0; k < 7; k++) { const cx = r.pick([r(0, 340), r(620, 940), r(2200, 2700), r(2860, W)]); for (let i = 0; i < 90; i++) { const [x, y] = polar(cx, 874, Math.sqrt(r()) * 112, r(-Math.PI, 0)); b += `<path d="${blob(r, x, y, r(9, 18), r(7, 13), 0.25, 5)}" fill="${r.pick(["#1d4a4b", "#235a55", "#17393f", "#c23f78", "#e0618f", "#a02f66"])}"/>`; } }
  return svg(linear("g1", [[0, "#1c335a"], [1, "#0b1730"]]) + radial("lamp", [[0, "#ffd98a", 0.75], [0.3, "#ffc861", 0.28], [1, "#ffc861", 0]]), b);
};

export { layers };
