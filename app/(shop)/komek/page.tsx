import css from "@/components/shop/Pages.module.css";
import shop from "@/components/shop/Shop.module.css";
import ui from "@/components/shop/ui.module.css";
import { faq, ozio } from "@/lib/site";

export const metadata = { title: "Kömək" };

/** Bu saytın öz qaydaları: lib/order.ts-dəki məntiqlə uyğun qalmalıdır */
const site = [
  { q: "Saytda necə sifariş verim?", a: "Məkanı açın, məhsulları səbətə atın, “Sifarişi rəsmiləşdir” düyməsinə keçin. Ünvanı, vaxtı və telefonu yazandan sonra sifariş nömrəsi alırsınız." },
  { q: "Bir neçə məkandan birdən sifariş vermək olur?", a: "Olur. Səbət hər məkanı ayrıca göstərir, sifarişlər ayrı-ayrı rəsmiləşir və ayrı kuryerlə gəlir." },
  { q: "Çatdırılma haqqı nə qədərdir?", a: "Hər məkanın öz haqqı var və səhifəsinin yuxarısında yazılıb. Məkanın göstərdiyi məbləğdən çox alanda çatdırılma pulsuzdur." },
  { q: "Kuryeri necə çağırım?", a: "“Kuryer” bölməsində götürüləcək və çatdırılacaq ünvanı yazın, sənəd, bağlama və ya yük seçin. Qiymət göndərdiyinizin növündən asılıdır və sifariş verməzdən əvvəl görünür." },
  { q: "Sifarişi necə ləğv edim?", a: "Sifariş “Qəbul edildi” mərhələsində ikən onun səhifəsindən ləğv edə bilərsiniz. Hazırlanmağa başlayıbsa, dəstəyə zəng edin." },
];

export default function Page() {
  return (
    <div className={shop.page}>
      <h1>Kömək</h1>
      <div className={css.help}>
        <div>
          {[...site, ...faq].map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
        <aside>
          <h2>Cavab tapmadınız?</h2>
          <p>Zəng edin və ya yazın.</p>
          <a className={ui.btn} href={`tel:${ozio.phone.replace(/ /g, "")}`}>{ozio.phone}</a>
          <a className={ui.ghost} href={`mailto:${ozio.email}`}>{ozio.email}</a>
        </aside>
      </div>
    </div>
  );
}
