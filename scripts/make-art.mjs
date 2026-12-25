// Bütün illüstrasiyaları yenidən yaradır: `npm run art` (və ya `npm run art qutab`)
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import sharp from "sharp";
import * as dishes from "./dishes.mjs";

const only = process.argv.slice(2);
const want = (name) => !only.length || only.some((o) => name.includes(o));
await mkdir("public/dishes", { recursive: true });
await mkdir("public/worlds", { recursive: true });

const jobs = [];
for (const [name, draw] of Object.entries(dishes)) {
  if (want(name)) jobs.push(sharp(Buffer.from(draw()), { unlimited: true }).webp({ quality: 86, alphaQuality: 90 }).toFile(`public/dishes/${name}.webp`));
}
if (existsSync(new URL("./worlds.mjs", import.meta.url))) {
  const { layers } = await import("./worlds.mjs");
  for (const [name, draw] of Object.entries(layers)) {
    if (want(name)) jobs.push(sharp(Buffer.from(draw()), { unlimited: true }).resize(2400).webp({ quality: 80, alphaQuality: 85 }).toFile(`public/worlds/${name}.webp`));
  }
}
await Promise.all(jobs);
console.log(`${jobs.length} şəkil hazırdır`);

// Süfrənin haşiyəsi: xalça ilmələri kimi xana-xana naxış
const half = ["g.........ii", "gg.......iim", ".gg.....iimm", "..g..i.iimmg", ".gg.iiiimmgg", "gg.iiiiimmgg"];
const full = [...half, ...half.slice(0, -1).reverse()].map((row) => row + [...row].reverse().join(""));
const rows = ["i".repeat(24), ".".repeat(24), ...full, ".".repeat(24), "i".repeat(24)];
const color = { i: "#f1ead8", m: "#c8413a", g: "#eeb13f" };
const knots = rows.flatMap((row, y) => [...row].map((c, x) => (color[c] ? `<rect x="${x * 6 + 0.4}" y="${y * 6 + 0.4}" width="5.2" height="5.2" rx="1.4" fill="${color[c]}"/>` : ""))).join("");
await writeFile("public/ornament.svg", `<svg xmlns="http://www.w3.org/2000/svg" width="144" height="${rows.length * 6}" viewBox="0 0 144 ${rows.length * 6}">${knots}</svg>`);
