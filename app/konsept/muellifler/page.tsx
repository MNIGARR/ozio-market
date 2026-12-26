import type { Metadata } from "next";
import credits from "../_ui/credits.json";
import { cut } from "../_ui/kit";

export const metadata: Metadata = { title: "Konsept şəkillərinin müəllifləri", robots: { index: false } };

/** Lisenziyalar müəllifin göstərilməsini tələb edir. Fonlar kəsilib, köynəyə kölgə əlavə olunub. */
export default function Page() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "2.5rem 1rem", color: "#2a1410", background: "#fff", colorScheme: "light", minHeight: "100svh" }}>
      <p><a href="/konsept/variantlar">Konseptlərə qayıt</a></p>
      <h1 style={{ margin: "1rem 0" }}>Konsept şəkillərinin müəllifləri</h1>
      <p>Aşağıdakı şəkillər Wikimedia Commons-dandır, fonları kəsilib, köynəyə kölgə əlavə olunub. Qalan şəkillər <a href="/sekiller">saytın öz siyahısındadır</a>.</p>
      <ul style={{ marginTop: "1.5rem" }}>
        {Object.entries(credits).map(([id, c]) => (
          <li key={id} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: ".6rem 0", borderTop: "1px solid #e8dcd2" }}>
            <img src={cut(id)} alt="" width={56} height={56} style={{ objectFit: "contain", flex: "none" }} />
            <span style={{ minWidth: 0, overflowWrap: "anywhere" }}><a href={c.page} target="_blank" rel="noreferrer">{c.title.replace(/\.\w+$/, "")}</a>, {c.author}, {c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="noreferrer">{c.license}</a> : c.license}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
