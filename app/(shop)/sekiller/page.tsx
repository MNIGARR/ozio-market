import css from "@/components/shop/Pages.module.css";
import shop from "@/components/shop/Shop.module.css";
import photos from "@/lib/photos.json";

export const metadata = { title: "Şəkillərin müəllifləri" };

/** Şəkillərin lisenziyası müəllifin göstərilməsini tələb edir. Öz şəkillərinizi qoyanda siyahı da qısalmalıdır. */
export default function Page() {
  return (
    <div className={shop.page}>
      <h1>Şəkillərin müəllifləri</h1>
      <p className={css.lead}>Məhsul şəkilləri Wikimedia Commons-dandır, ölçüsü dəyişdirilib və kəsilib. Marka adları və loqoları öz sahiblərinə məxsusdur, burada yalnız təqdimat üçün göstərilir.</p>
      <ul className={css.credits}>
        {Object.entries(photos).map(([id, p]) => (
          <li key={id}>
            <img src={id.includes("/") ? `/${id}.webp` : `/foods/${id}.webp`} alt="" width={480} height={360} loading="lazy" />
            <p><a href={p.page} target="_blank" rel="noreferrer">{p.title.replace(/\.\w+$/, "")}</a>{p.author}, {"licenseUrl" in p && p.licenseUrl ? <a href={p.licenseUrl} target="_blank" rel="noreferrer">{p.license}</a> : p.license}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
