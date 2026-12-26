import type { Metadata, Viewport } from "next";
import { Baloo_2, Onest } from "next/font/google";
import type { CSSProperties } from "react";
import House, { type Paint } from "./House";
import Recipe from "./Recipe";
import BigText from "./BigText";
import { Icon, Logo, Pile, azn, cut, type Item } from "../_ui/kit";
import css from "./qapilar.module.css";

const head = Baloo_2({ subsets: ["latin", "latin-ext"], weight: ["600", "700", "800"], variable: "--head" });
const body = Onest({ subsets: ["latin", "latin-ext"], variable: "--body" });

export const metadata: Metadata = { title: "Qapılar | Ozio konsepti", robots: { index: false } };
export const viewport: Viewport = { themeColor: "#f7a823" };

const paint: Record<string, Paint> = {
  market: { wall: "#fff3d9", a: "#d5402b", b: "#f7a823", c: "#2f7a4b" },
  restoran: { wall: "#d5402b", a: "#f7a823", b: "#2b3580", c: "#f58fa3" },
  orqanik: { wall: "#2f7a4b", a: "#f7a823", b: "#d5402b", c: "#a9cf5a" },
  kuryer: { wall: "#2b3580", a: "#f58fa3", b: "#f7a823", c: "#d5402b" },
  resept: { wall: "#f58fa3", a: "#2b3580", b: "#d5402b", c: "#f7a823" },
};

const doors: { id: string; name: string; note: string; roof: "step" | "gable" | "horn" | "sun" | "zig"; w?: number; h?: number; door?: "step"; items: Item[] }[] = [
  { id: "market", name: "Super market", note: "Ərzaqdan elektronikaya, hər şey", roof: "step", w: 420, h: 540, items: [
    { n: "canta", x: 19, y: 7, w: 37, r: -4 }, { n: "qulaqliq", x: 53, y: 13, w: 27, r: 6 }, { n: "banan", x: 6, y: -3, w: 34, z: 2 }, { n: "stan", x: 56, y: -2, w: 40, z: 3 }, { n: "basketbol", x: 39, y: -3, w: 21, z: 2 } ] },
  { id: "restoran", name: "Restoranlar", note: "KFC, McDonald’s, dönər, pizza", roof: "gable", items: [
    { n: "", src: "/products/kokteyl.webp", x: 60, y: 4, w: 19, r: 5 }, { n: "", src: "/products/fri.webp", x: 23, y: 4, w: 30, r: -6 }, { n: "", src: "/products/burger.webp", x: 26, y: -4, w: 56, z: 2 } ] },
  { id: "orqanik", name: "Orqanik", note: "Bağdan, kənddən, arıxanadan", roof: "sun", door: "step", items: [
    { n: "bal", x: 30, y: 5, w: 34 }, { n: "kok", x: 42, y: -2, w: 60, z: 2 }, { n: "nar", x: 6, y: -3, w: 46, z: 3 } ] },
  { id: "kuryer", name: "Kuryer", note: "Bağlamanı apar, gətir", roof: "horn", items: [] },
  { id: "resept", name: "Reseptlər", note: "Ərzağı ilə birlikdə gəlir", roof: "zig", door: "step", items: [
    { n: "zeytun-yagi", x: 47, y: 9, w: 46 }, { n: "", src: "/products/pizza.webp", x: 9, y: 0, w: 70, z: 2 } ] },
];

const windows = [
  { name: "Ərzaq", list: "Çörək, süd, düyü, şirniyyat", img: "kruassan", w: 92, bg: "#f7a823" },
  { name: "Meyvə-tərəvəz", list: "Alma, banan, pomidor, göyərti", img: "pomidor", w: 84, bg: "#2f7a4b" },
  { name: "Ət məhsulları", list: "Mal, quzu, toyuq, balıq", img: "et", w: 88, bg: "#f58fa3" },
  { name: "Elektronika", list: "Telefon, planşet, qulaqlıq", img: "coystik", w: 92, bg: "#2b3580" },
  { name: "İdman", list: "Top, dəbilqə, trenajor", img: "debilqe", w: 88, bg: "#fff3d9" },
  { name: "Geyim", list: "Ayaqqabı, çanta, uşaq geyimi", img: "dashiki", w: 90, bg: "#6d2f8e" },
];

const signs = [
  { id: "kfc", drop: 40 }, { id: "mcdonalds", drop: 92 }, { id: "saurma-n1", drop: 56 }, { id: "papa-johns", drop: 110 },
  { id: "burger-king", drop: 48 }, { id: "subway", drop: 96 }, { id: "corekci", drop: 60 },
];
const meals = [
  { name: "Cizburger", src: "/products/burger.webp", price: 8.9, w: 86 },
  { name: "Kartof fri", src: "/products/fri.webp", price: 3.5, w: 52 },
  { name: "Marqarita", src: "/products/pizza.webp", price: 14.9, w: 100 },
  { name: "Naqqets", src: "/products/naggets.webp", price: 6.4, w: 88 },
  { name: "Şokoladlı kokteyl", src: "/products/kokteyl.webp", price: 5.2, w: 34 },
];
const farm = [
  { name: "Dağ balı", from: "1 kq", img: "bal", price: 24 },
  { name: "Yerkökü", from: "1 dəstə", img: "kok", price: 1.8 },
  { name: "Göyçay narı", from: "1 kq", img: "nar", price: 3.6 },
  { name: "Zeytun yağı", from: "500 ml", img: "zeytun-yagi", price: 16.5 },
];

export default function Qapilar() {
  return (
    <main className={`${css.page} ${head.variable} ${body.variable}`}>
      <header className={css.top}>
        <a href="#top" aria-label="Ozio, başlanğıc"><Logo className={css.logo} /></a>
        <nav aria-label="Modullar">{doors.map((d) => <a key={d.id} href={`#${d.id}`}>{d.name}</a>)}</nav>
        <BigText className={css.pill} />
        <a className={css.pill} href="#market" data-dark><Icon name="cart" />Səbət</a>
      </header>

      <section className={css.hero} id="top">
        <div className={css.say}>
          <h1>Nə axtarsan, Ozio-da</h1>
          <form className={css.search} role="search" action="#market">
            <Icon name="search" size={26} />
            <input id="q1" type="search" placeholder="Banan, qulaqlıq, dönər..." aria-label="Axtarış" />
            <button type="button" aria-label="Səslə axtar"><Icon name="mic" size={26} /></button>
          </form>
        </div>
        <div className={css.street}>
          {doors.map((d) => (
            <a key={d.id} href={`#${d.id}`} className={css.house} data-id={d.id}>
              <span className={css.front}>
                <House id={d.id} name={d.name} roof={d.roof} paint={paint[d.id]} w={d.w} h={d.h} door={d.door} />
                {d.id === "kuryer"
                  ? <span className={css.rider} aria-hidden="true"><i /><Logo /></span>
                  : <Pile className={css.pile} items={d.items} />}
              </span>
              <span className={css.note}>{d.note}</span>
            </a>
          ))}
        </div>
      </section>

      <section className={css.market} id="market">
        <div className={css.title}>
          <h2>Super market</h2>
          <p>Altı şöbə, bir səbət. Südü də, qulaqlığı da eyni sifarişə at, bir qapıya gəlsin.</p>
        </div>
        <ul className={css.arcade}>
          {windows.map((w) => (
            <li key={w.name}><a href="#market">
              <span className={css.arch} style={{ background: w.bg }}><img src={cut(w.img)} alt="" style={{ width: `${w.w}%` }} /></span>
              <b>{w.name}</b><small>{w.list}</small>
            </a></li>
          ))}
        </ul>
      </section>

      <section className={css.night} id="restoran">
        <ul className={css.signs}>{signs.map((s) => <li key={s.id} style={{ "--drop": `${s.drop}px` } as CSSProperties}><img src={`/brands/${s.id}.webp`} alt={s.id} /></li>)}</ul>
        <div className={css.title}>
          <h2>Bu axşam nə yeyirik?</h2>
          <p>Sevdiyin restoranı lövhəsindən tanı, yemək isti gəlsin.</p>
        </div>
        <ul className={css.meals}>
          {meals.map((m) => (
            <li key={m.name}>
              <span><img src={m.src} alt="" style={{ width: `${m.w}%` }} /></span>
              <b>{m.name}</b><em>{azn(m.price)}</em>
              <button type="button" aria-label={`${m.name}, səbətə at`}><Icon name="plus" /></button>
            </li>
          ))}
        </ul>
      </section>

      <div className={css.yards}>
        <section className={css.farm} id="orqanik">
          <h2>Orqanik həyət</h2>
          <p>Kimyəvi gübrəsiz yetişən məhsullar ayrıca bölmədədir, adi rəflə qarışmır.</p>
          <ul>{farm.map((f) => (
            <li key={f.name}><span><img src={cut(f.img)} alt="" /></span><b>{f.name}</b><small>{f.from}</small><em>{azn(f.price)}</em></li>
          ))}</ul>
        </section>
        <section className={css.courier} id="kuryer">
          <h2>Kuryer çağır</h2>
          <p>Evdə qalan açar, sənəd, hədiyyə. Ünvanı yaz, motosiklet yola çıxsın.</p>
          <form>
            <label htmlFor="from1"><Icon name="pin" />Haradan<input id="from1" defaultValue="Nizami küçəsi 24" /></label>
            <label htmlFor="to1"><Icon name="pin" />Haraya<input id="to1" defaultValue="Gənclik, Atatürk pr. 7" /></label>
            <button type="button">Kuryeri göndər<Icon name="arrow" /></button>
          </form>
          <div className={css.road} aria-hidden="true"><span><i /><Logo /></span></div>
        </section>
      </div>

      <section className={css.recipe} id="resept">
        <div className={css.plate}><img src="/dishes/plov.webp" alt="Şah plov" /></div>
        <Recipe />
      </section>

      <section className={css.all}>
        <h2>Uşaq da tapır, nənə də</h2>
        <ul>
          <li><img src={cut("ayi")} alt="" /><div><b>Uşaqlar</b><p>Oxumadan da seçir: hər qapının öz rəngi və şəkli var.</p></div></li>
          <li><img src={cut("rubik")} alt="" /><div><b>Valideynlər</b><p>Market, nahar və kuryer bir səbətdə, bir ödənişdə.</p></div></li>
          <li><img src={cut("bal")} alt="" /><div><b>Nənə və babalar</b><p>Yazını böyüt, səslə axtar və ya zəng edib sifariş ver.</p></div></li>
        </ul>
      </section>

      <footer className={css.foot}>
        <Logo className={css.logo} />
        <p>Nə axtarsan, Ozio-da</p>
        <small>Dizayn konseptidir. Qiymətlər və ünvanlar nümunədir. <a href="/konsept/muellifler">Şəkillərin müəllifləri</a>, <a href="/konsept/variantlar">bütün konseptlər</a></small>
      </footer>
    </main>
  );
}
