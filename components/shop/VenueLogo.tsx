import type { Venue } from "@/lib/catalog";
import css from "./Shop.module.css";

/** Loqosu olmayan markanın adı öz rəngində yazılır. Marka olmayan nümunə məkanlarda heç nə çıxmır. */
export default function VenueLogo({ venue: v }: { venue: Venue }) {
  if (!v.logo && !v.brand) return null;
  return (
    <span className={css.logo} style={v.logo ? undefined : { background: v.color }}>
      {v.logo ? <img src={`/brands/${v.id}.webp`} alt="" width={320} height={200} loading="lazy" /> : <b aria-hidden="true">{v.name}</b>}
    </span>
  );
}
