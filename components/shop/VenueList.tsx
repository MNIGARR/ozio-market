"use client";

import { useState } from "react";
import { tags, venues, type Kind } from "@/lib/catalog";
import { isOpen } from "@/lib/order";
import { useNow } from "@/lib/store";
import { Toggle } from "./ui";
import VenueCard from "./VenueCard";
import css from "./Shop.module.css";
import ui from "./ui.module.css";

const sorts = {
  tovsiye: { name: "Tövsiyə olunan", by: null },
  reytinq: { name: "Reytinqi yüksək", by: "rate" },
  vaxt: { name: "Ən tez çatan", by: "time" },
  haqq: { name: "Çatdırılması ucuz", by: "fee" },
  minimum: { name: "Minimumu az", by: "min" },
} as const;

export default function VenueList({ kind, title, tag: first }: { kind: Kind; title: string; tag: string }) {
  const own = tags.filter((t) => t.kind === kind);
  const [tag, setTag] = useState(own.some((t) => t.id === first) ? first : "");
  const [sort, setSort] = useState<keyof typeof sorts>("tovsiye");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const now = useNow();

  const by = sorts[sort].by;
  const found = venues
    .filter((v) => v.kind === kind && (!tag || v.tags.includes(tag)) && (!onlyOpen || !now || isOpen(v, now)))
    // Bağlı məkanlar həmişə sonda, qalanları seçilmiş sıra ilə
    .sort((a, b) => (now ? Number(isOpen(b, now)) - Number(isOpen(a, now)) : 0) || (!by ? 0 : by === "time" ? a.time[0] - b.time[0] : by === "rate" ? b.rate - a.rate : a[by] - b[by]));

  return (
    <div className={css.page}>
      <h1>{title}</h1>
      <div className={css.filters}>
        <div role="group" aria-label="Növ" className={css.kinds}>
          <button type="button" className={css.kind} aria-pressed={!tag} onClick={() => setTag("")}><img src={`/icons/hamisi-${kind}.webp`} alt="" width={144} height={144} />Hamısı</button>
          {own.map((t) => (
            <button key={t.id} type="button" className={css.kind} aria-pressed={tag === t.id} onClick={() => setTag(t.id)}><img src={`/icons/${t.id}.webp`} alt="" width={144} height={144} />{t.name}</button>
          ))}
        </div>
        <div className={css.tools}>
          <Toggle label="İndi açıq olanlar" on={onlyOpen} onChange={setOnlyOpen} />
          <label className={css.sort}>
            <span>Sıralama</span>
            <select className={ui.select} value={sort} onChange={(e) => setSort(e.target.value as keyof typeof sorts)}>
              {Object.entries(sorts).map(([id, s]) => <option key={id} value={id}>{s.name}</option>)}
            </select>
          </label>
        </div>
      </div>
      {found.length ? (
        <ul className={css.venues}>{found.map((v) => <VenueCard key={v.id} venue={v} />)}</ul>
      ) : (
        <div className={css.empty}>
          <p>Bu seçimə uyğun məkan yoxdur.</p>
          <button type="button" className={ui.ghost} onClick={() => { setTag(""); setOnlyOpen(false); }}>Filtrləri sıfırla</button>
        </div>
      )}
    </div>
  );
}
