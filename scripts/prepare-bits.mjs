// İnqrediyent şəkillərini ayrı-ayrı parçalara bölür: `npm run bits`
// Orijinallara toxunmur, nəticə: public/bits/<məhsul>-<nömrə>.webp və lib/bits.json
import { mkdir, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const sheets = {
  pizza: "c3c8dbc1-7a96-4ccc-9321-929f91e4f8ff.png",
  burger: "a70afc42-a5bc-4ab0-9c68-fe3f54ca8b35.png",
  naggets: "1c99e590-31ea-4a44-938d-f8578ec3c0ef.png",
  fri: "3aa3d55b-7b0e-4761-bc78-4fa6a6f7c2e2.png",
  kokteyl: "a1d9dcfa-9048-44e9-854e-fb6d35af15f5.png",
};
const CELL = 6;
await rm("public/bits", { recursive: true, force: true });
await mkdir("public/bits", { recursive: true });

const all = await Promise.all(Object.entries(sheets).map(async ([id, file]) => {
  const { data, info: { width: w, height: h } } = await sharp(`public/images/${file}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const gw = Math.ceil(w / CELL), gh = Math.ceil(h / CELL);
  const full = new Uint8Array(gw * gh);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 24) full[Math.floor(y / CELL) * gw + Math.floor(x / CELL)] = 1;
  // Bir-birinə toxunan (aralarında ən çox bir xana olan) nöqtələr bir parçadır
  const label = new Int32Array(gw * gh).fill(-1);
  const parts = [];
  for (let s = 0; s < full.length; s++) {
    if (!full[s] || label[s] >= 0) continue;
    const n = parts.length, stack = [s], box = { x0: gw, y0: gh, x1: 0, y1: 0, cells: 0 };
    label[s] = n;
    while (stack.length) {
      const c = stack.pop(), cx = c % gw, cy = (c - cx) / gw;
      box.cells++; box.x0 = Math.min(box.x0, cx); box.x1 = Math.max(box.x1, cx); box.y0 = Math.min(box.y0, cy); box.y1 = Math.max(box.y1, cy);
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        const nx = cx + dx, ny = cy + dy, k = ny * gw + nx;
        if (nx >= 0 && ny >= 0 && nx < gw && ny < gh && full[k] && label[k] < 0) { label[k] = n; stack.push(k); }
      }
    }
    parts.push({ n, ...box });
  }
  const good = parts.filter((p) => p.cells >= 9).sort((a, b) => b.cells - a.cells);
  return Promise.all(good.map(async (p, i) => {
    const left = p.x0 * CELL, top = p.y0 * CELL, bw = Math.min(w, (p.x1 + 1) * CELL) - left, bh = Math.min(h, (p.y1 + 1) * CELL) - top;
    const out = Buffer.alloc(bw * bh * 4);
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      const gx = Math.floor((x + left) / CELL), gy = Math.floor((y + top) / CELL);
      if (label[gy * gw + gx] !== p.n) continue;
      const from = ((y + top) * w + x + left) * 4;
      data.copy(out, (y * bw + x) * 4, from, from + 4);
    }
    const src = `${id}-${i + 1}.webp`;
    await sharp(out, { raw: { width: bw, height: bh, channels: 4 } }).webp({ quality: 88, alphaQuality: 95 }).toFile(`public/bits/${src}`);
    return { product: id, src, w: bw, h: bh };
  }));
}));
const list = all.flat();
await writeFile("lib/bits.json", JSON.stringify(list, null, 1) + "\n");
console.log(list.map((b) => `${b.src} ${b.w}x${b.h}`).join("\n"));
