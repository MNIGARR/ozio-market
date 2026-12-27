// Qəhrəman kartlarının şəkilləri: `npm run heroes`
// Orijinallara toxunmur, nəticə: public/heroes/{id}.webp
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const from = "public/images";
const out = process.argv[2] ?? "public/heroes";

// DİQQƏT: verilən faylların adı bir sıra sürüşüb (Ozio-Aylin.png astronavtdır, Ozio-Zirve.png sehrbazdır).
// Solda şəkildəki qəhrəman, sağda onun durduğu fayl. Fayllar düzgün adla gəlsə, yalnız bu siyahını dəyişin.
const small = {
  astronaut: "Aylin", aylin: "Bear", bear: "Bolt", bolt: "Bot", bot: "Bunny", bunny: "Cat", cat: "Chef", chef: "Chick",
  chick: "Cola", cola: "Diamond", diamond: "Dino", dino: "Dog", dog: "Dondurma", dondurma: "Drone", drone: "Fox", fox: "Fri",
  fri: "Frog", frog: "Gift", gift: "Girl", girl: "Heart", heart: "Hero", hero: "Hippo", hippo: "Hotdog", hotdog: "Koala",
  koala: "Kuryer", capar: "Lion", lion: "Llama", llama: "Ninja", ninja: "Panda", panda: "Panther", panther: "Penguin",
  penguin: "Pizza", pizza: "Professor", professor: "Raccoon", raccoon: "Shark", shark: "Star", star: "Tiger", tiger: "Unicorn",
  unicorn: "Wizard", wizard: "Zirve",
};
// Böyüklərin ayrıca faylı yoxdur: afişdən kəsilir (solu, yuxarısı). Ayrıca şəkil gələndə bunu əvəz edin.
const big = { kiber: [10, 215], it: [258, 246], das: [482, 256], supergirl: [735, 256], kuryer: [985, 390], ildirim: [1236, 270] };

await mkdir(out, { recursive: true });
await Promise.all([
  ...Object.entries(small).map(async ([id, file]) => {
    // Fonun demək olar görünməyən qalığı kəsilir, yoxsa trim boş yeri saxlayır
    const { data, info } = await sharp(`${from}/Ozio-${file}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 3; i < data.length; i += 4) if (data[i] < 24) data[i] = 0;
    const cut = await sharp(data, { raw: info }).png().toBuffer();
    await sharp(cut).trim({ background: "#0000", threshold: 1 }).resize(600, 720, { fit: "inside" }).webp({ quality: 84, alphaQuality: 90 }).toFile(`${out}/${id}.webp`);
  }),
  ...Object.entries(big).map(([id, [left, top]]) =>
    sharp(`${from}/qehremanlar-boyuk.jpg`).extract({ left, top, width: 300, height: 450 }).resize(600, 900, { kernel: "lanczos3" }).sharpen({ sigma: 1.1, m1: .4, m2: 1.6 }).webp({ quality: 84 }).toFile(`${out}/${id}.webp`)),
]);
