import css from "@/components/shop/Pages.module.css";
import shop from "@/components/shop/Shop.module.css";
import ui from "@/components/shop/ui.module.css";
import { ozio, references } from "@/lib/site";

export const metadata = { title: "Ozio Plus" };

export default function Page() {
  return (
    <div className={shop.page}>
      <h1>Ozio Plus</h1>
      <p className={css.lead}>Bonus (keşbek) proqramı: 100-dən çox tərəfdaş mağazada alış-veriş edin, qazandığınız bonusu növbəti alışda xərcləyin.</p>
      <ol className={css.how}>
        <li><h2>Tətbiqi yükləyin</h2><p>App Store və ya Google Play-də «OZİO» yazın, qeydiyyatdan keçin.</p></li>
        <li><h2>Kartı göstərin</h2><p>Tərəfdaş mağazada ödəyəndə tətbiqi və ya kartı istifadə edin.</p></li>
        <li><h2>Bonusu xərcləyin</h2><p>Yığılan keşbek növbəti alış-verişdə istifadə olunur.</p></li>
      </ol>
      <p className={css.actions}><a href={ozio.app} className={ui.btn} target="_blank" rel="noreferrer">Tətbiqi yüklə</a> <a href={ozio.partnerForm} className={ui.ghost} target="_blank" rel="noreferrer">Tərəfdaş ol</a></p>
      <section>
        <div className={shop.title}><h2>Referanslar</h2></div>
        <ul className={css.logos}>{references.map((r) => <li key={r.id} data-dark={r.dark || undefined}><img src={`/partners/${r.id}.webp`} alt={r.name} width={400} height={200} loading="lazy" /></li>)}</ul>
      </section>
    </div>
  );
}
