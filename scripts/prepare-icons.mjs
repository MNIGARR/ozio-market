// Kateqoriya şəkillərinin açıq boz fonunu silir, yumşaq kölgəni saxlayır: `npm run icons`
// Orijinallara toxunmur, nəticə: public/icons/{kateqoriya}.webp
import sharp from "sharp";

const out = process.argv[2] ?? "public/icons";
const files = {
  supermarket: "1c29aabd-f9d7-42c2-b1e9-53cbf061e63a.png",
  idman: "34a3d905-3c1b-46c7-8279-42cbfc8aa8dc.png",
  heyvan: "39591ee1-40d1-4523-974b-c83776d63030.png",
  gul: "46c7be74-0eb1-44ea-b978-154edb1ae7d8.png",
  ev: "56265ad1-fe72-4d12-8f5f-89b6207d5a11.png",
  kosmetika: "6a24f5ba-2680-4db1-8619-7630d17221c9.png",
  kitab: "d1401ef4-7126-432d-abe9-a100629f93ef.png",
  elektronika: "e1888ee0-0255-4c8b-a7c9-083421cbf119.png",
};
/** Fonla eyni rəngdə olan açıq səth: silinmə bu çoxbucaqlının içinə girmir (0–1 koordinatları) */
const keep = { kitab: [[.232, .30], [.50, .215], [.755, .30], [.755, .36], [.53, .49], [.225, .385]] };
/** Kölgənin başladığı hündürlük */
const floor = { supermarket: .83, idman: .58, heyvan: .78, gul: .88, ev: .76, kosmetika: .85, kitab: .7, elektronika: .82 };
const S = 627;

await Promise.all(Object.entries(files).map(async ([id, file]) => {
  const d = await sharp(`public/images/kateqoriyalar/${file}`).removeAlpha().resize(S, S).raw().toBuffer();
  // Fon hamar keçiddir: dörd küncün rəngi arasında hesablanır
  const corner = (x0, y0) => [0, 1, 2].map((k) => { let s = 0; for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) s += d[((y0 + y) * S + x0 + x) * 3 + k]; return s / 400; });
  const [a, b, c, e] = [corner(0, 0), corner(S - 20, 0), corner(0, S - 20), corner(S - 20, S - 20)];
  const back = (i, k) => { const u = (i % S) / S, v = Math.floor(i / S) / S; return (a[k] * (1 - u) + b[k] * u) * (1 - v) + (c[k] * (1 - u) + e[k] * u) * v; };
  const off = (i) => [0, 1, 2].map((k) => d[i * 3 + k] - back(i, k));
  const poly = keep[id];
  const held = (i) => {
    if (!poly) return false;
    const x = (i % S) / S, y = Math.floor(i / S) / S;
    let inside = false;
    for (let n = 0, m = poly.length - 1; n < poly.length; m = n++) { const [x1, y1] = poly[n], [x2, y2] = poly[m]; if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) inside = !inside; }
    return inside;
  };
  const near = (i) => { const o = off(i); return Math.max(...o.map(Math.abs)) < 6; };
  // Kölgə: fondan tünd, amma rəngsiz. Əşyanın altında daha tünd və kəskin olur.
  const shadow = (i, low) => { const o = off(i); return Math.max(...o) < 6 && Math.min(...o) > (low ? -150 : -70) && Math.max(...o) - Math.min(...o) < (low ? 16 : 9); };
  const step = (i, j) => Math.max(...[0, 1, 2].map((k) => Math.abs(d[i * 3 + k] - d[j * 3 + k])));

  const bg = new Uint8Array(S * S);
  const flood = (seed) => {
    const list = [seed]; bg[seed] = 1;
    for (let n = 0; n < list.length; n++) {
      const i = list[n], x = i % S;
      for (const j of [x && i - 1, x < S - 1 && i + 1, i - S, i + S]) {
        if (j === false || j < 0 || j >= S * S || bg[j]) continue;
        if (held(j)) continue;
        const low = Math.floor(j / S) > S * floor[id];
        if (near(j) || (shadow(j, low) && step(i, j) < (low ? 9 : 4))) { bg[j] = 1; list.push(j); }
      }
    }
    return list;
  };
  for (let x = 0; x < S; x++) for (const i of [x, (S - 1) * S + x, x * S, x * S + S - 1]) if (!bg[i]) flood(i);
  // Əşyanın içindəki boşluq (qulaqlığın qövsü): böyük və fonla eyni rəngdə olan sahə
  if (id === "elektronika") { const mid = Math.floor(S * .42) * S + Math.floor(S / 2); if (!bg[mid] && near(mid)) flood(mid); }

  const px = Buffer.alloc(S * S * 4);
  for (let i = 0; i < S * S; i++) {
    if (!bg[i]) { for (let k = 0; k < 3; k++) px[i * 4 + k] = d[i * 3 + k]; px[i * 4 + 3] = 255; continue; }
    const dark = Math.max(0, ...[0, 1, 2].map((k) => 1 - d[i * 3 + k] / back(i, k)));
    px[i * 4 + 3] = Math.round(255 * Math.max(0, dark - .02));
  }
  // Kənarda fonun rəngi qarışıb: üç piksel içəridən yumşaq keçidlə kəsilir, rəng içəridən götürülür
  const depth = new Uint8Array(S * S).fill(9);
  let ring = [];
  for (let i = S; i < S * (S - 1); i++) if (!bg[i] && (bg[i - 1] || bg[i + 1] || bg[i - S] || bg[i + S])) { depth[i] = 0; ring.push(i); }
  const rings = [ring];
  for (let n = 1; n < 4; n++) {
    const next = [];
    for (const i of ring) for (const j of [i - 1, i + 1, i - S, i + S]) if (!bg[j] && depth[j] === 9) { depth[j] = n; next.push(j); }
    rings.push(ring = next);
  }
  for (let n = 2; n >= 0; n--) for (const i of rings[n]) {
    const from = [i - 1, i + 1, i - S, i + S, i - S - 1, i - S + 1, i + S - 1, i + S + 1].filter((j) => !bg[j] && depth[j] > n);
    if (from.length) for (let k = 0; k < 3; k++) px[i * 4 + k] = from.reduce((s, j) => s + px[j * 4 + k], 0) / from.length;
    px[i * 4 + 3] = [40, 130, 220][n];
  }
  const cut = await sharp(px, { raw: { width: S, height: S, channels: 4 } }).png().toBuffer();
  await sharp(cut).trim({ threshold: 20 }).resize(168, 168, { fit: "contain", background: "#0000" }).webp({ quality: 90, alphaQuality: 100 }).toFile(`${out}/${id}.webp`);
}));

// Fonu əvvəlcədən silinmiş şəkillər: yalnız ətrafdakı solğun halə təmizlənir, boş kənarlar kəsilir
await Promise.all(["burger", "pizza", "doner", "kofe", "desert", "susi"].map(async (id) => {
  const { data, info } = await sharp(`public/images/kateqoriyalar/${id}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) data[i] = Math.max(0, Math.round((data[i] - 48) * 255 / 207));
  const cut = await sharp(data, { raw: info }).png().toBuffer();
  await sharp(cut).trim({ background: "#0000", threshold: 20 }).resize(168, 168, { fit: "contain", background: "#0000" }).webp({ quality: 90, alphaQuality: 100 }).toFile(`${out}/${id}.webp`);
}));
