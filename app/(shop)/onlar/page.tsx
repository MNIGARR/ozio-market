import PageHead from "@/components/shop/PageHead";
import css from "@/components/shop/Pages.module.css";
import shop from "@/components/shop/Shop.module.css";
import ui from "@/components/shop/ui.module.css";
import { ozio } from "@/lib/site";

export const metadata = { title: "OZİO 10-lar" };

export default function Page() {
  return (
    <div className={shop.page} data-tone="onlar">
      <PageHead tone="onlar" title="OZİO 10-lar" text="Ay ərzində fiziki marketlərdə 9 alış-veriş edin. 10-cu alış-veriş üçün endirim kuponu balansınıza əlavə olunur.">
        <a href={ozio.app} className={ui.btn} target="_blank" rel="noreferrer">Tətbiqi yüklə</a>
      </PageHead>
      <ol className={css.ten} aria-label="Ay ərzində 10 alış">
        {Array.from({ length: 10 }, (_, i) => <li key={i}>{i < 9 ? i + 1 : "Kupon"}</li>)}
      </ol>
      <p className={css.lead}>Kampaniya tətbiqdə keçərlidir. Alışların sayılması üçün tətbiqdə kartınızı seçin.</p>
    </div>
  );
}
