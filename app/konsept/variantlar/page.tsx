import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { Icon, Logo } from "../_ui/kit";
import css from "./variantlar.module.css";

const body = Onest({ subsets: ["latin", "latin-ext"], variable: "--body" });
export const metadata: Metadata = { title: "Ozio landing konseptləri", robots: { index: false } };

const works = [
  { id: "qapilar", name: "Qapılar", idea: "Sayt bir küçədir, hər modul öz evində yaşayır.", why: "Ən tanış və ən mehriban variant. Uşaq da, yaşlı da rəngindən və qapısından tapır.", from: "Ndebele evlərinin divar naxışı", bg: "#f7a823", ink: "#21100f" },
  { id: "gunes", name: "Günəş", idea: "Böyük axtarış xətti, arxasında günəş, önündə hər şey.", why: "“Nə axtarsan, Ozio-da” fikrini ən birbaşa deyən variant. Reklam üçün ən təsirli açılış.", from: "Savanna qürubu, Masai muncuqları", bg: "#8c1535", ink: "#fff4dc" },
  { id: "zolaqlar", name: "Zolaqlar", idea: "Beş modul, beş nəhəng söz. Üstünə gələndə açılır.", why: "Ən sürətli və ən müasir variant. İlk ekranda saytın bütün xidmətləri oxunur.", from: "Kente parçasının toxunuşu", bg: "#13734a", ink: "#fffaf0" },
];

export default function Konsept() {
  return (
    <main className={`${css.page} ${body.variable}`}>
      <header>
        <Logo className={css.logo} />
        <h1>Ozio üçün üç landing dizaynı</h1>
        <p>Hər üçündə beş modul var: super market, restoranlar, orqanik, kuryer və reseptlər. Şəklə basanda dizayn canlı açılır.</p>
      </header>
      <div className={css.works}>
        {works.map((w) => (
          <article key={w.id} style={{ background: w.bg, color: w.ink }}>
            <div className={css.about}>
              <h2>{w.name}</h2>
              <p><b>{w.idea}</b></p>
              <p>{w.why}</p>
              <p>İlham: {w.from}</p>
              <nav aria-label={w.name}>
                <a href={`/konsept/${w.id}`}>Canlı aç<Icon name="arrow" /></a>
                <a href={`/konsept/sekil/${w.id}.jpg`} download={`ozio-${w.id}.jpg`}>Tam şəkli yüklə</a>
              </nav>
            </div>
            <a href={`/konsept/${w.id}`} className={css.screens} aria-label={`${w.name} dizaynını canlı aç`}>
              <img src={`/konsept/sekil/${w.id}-kompyuter.webp`} alt={`${w.name}: kompüter görünüşü`} width={1440} height={900} />
              <img src={`/konsept/sekil/${w.id}-telefon.webp`} alt={`${w.name}: telefon görünüşü`} width={390} height={844} />
            </a>
          </article>
        ))}
      </div>
      <footer>Məhsul qiymətləri, vaxtlar və ünvanlar nümunədir. Marka loqoları yalnız təqdimat üçün göstərilir. <a href="/konsept/muellifler">Şəkillərin müəllifləri</a></footer>
    </main>
  );
}
