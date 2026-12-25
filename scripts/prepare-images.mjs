// public/images içindəki orijinalları kəsib yüngülləşdirir: `npm run images`
// Orijinal fayllara toxunmur, nəticəni public/products qovluğuna yazır.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const files = {
  pizza: "7d002708-03de-45de-a699-38bd41ce1045.png",
  burger: "24e17d24-b8d5-472e-b1d3-5f580bba1495.png",
  naggets: "81476f52-c135-4b5a-b0a0-4da14d5a3a6f.png",
  fri: "5de487af-1cfd-4bf6-a373-b2eea9601807.png",
  kokteyl: "fa335136-135d-44ee-9158-fe4ad370aeb3.png",
};
await mkdir("public/products", { recursive: true });
await Promise.all(Object.entries(files).map(async ([id, file]) => {
  const cut = await sharp(`public/images/${file}`).trim({ threshold: 8 }).png().toBuffer();
  await sharp(cut).resize(1300, 1300, { fit: "inside", withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 95 }).toFile(`public/products/${id}.webp`);
  await sharp(cut).resize(260, 260, { fit: "inside" }).webp({ quality: 84 }).toFile(`public/products/${id}-small.webp`);
}));
