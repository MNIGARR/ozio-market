import type { Metadata, Viewport } from "next";
import { Anybody, Reddit_Sans } from "next/font/google";
import Bands from "./Bands";
import Kente, { weave } from "./Kente";
import Shelf from "./Shelf";
import { Parcel, Portions } from "./Tools";
import { Icon, Logo, azn, cut } from "../_ui/kit";
import css from "./zolaqlar.module.css";

const head = Anybody({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--head" });
const body = Reddit_Sans({ subsets: ["latin", "latin-ext"], variable: "--body" });

export const metadata: Metadata = { title: "Zolaqlar | Ozio konsepti", robots: { index: false } };
export const viewport: Viewport = { themeColor: "#1d0f0a" };

const places = [
  { id: "kfc", img: "/covers/kfc.webp", name: "KFC", time: 25 }, { id: "mcdonalds", img: "/covers/mcdonalds.webp", name: "McDonald’s", time: 20 },
  { id: "saurma-n1", img: "/covers/doner.webp", name: "Şaurma №1", time: 15 }, { id: "papa-johns", img: "/covers/papa-johns.webp", name: "Papa Johns", time: 30 },
  { id: "subway", img: "/covers/subway.webp", name: "Subway", time: 20 }, { id: "corekci", img: "/covers/corekci.webp", name: "Çörəkçi", time: 25 },
];
const farm = [
  { n: "bal", t: "Dağ balı", f: "Qax", p: 24 }, { n: "nar", t: "Nar", f: "Göyçay", p: 3.6 }, { n: "kok", t: "Yerkökü", f: "Qusar", p: 1.8 }, { n: "alma", t: "Alma", f: "Quba", p: 2.4 },
];

export default function Zolaqlar() {
  return (
    <main className={`${css.page} ${head.variable} ${body.variable}`} id="top">
      <div className={css.first}>
        <header className={css.top}>
          <a href="#top" aria-label="Ozio, başlanğıc"><Logo className={css.logo} /></a>
          <h1>Nə axtarsan, Ozio-da</h1>
          <form role="search" action="#market"><Icon name="search" /><input id="q3" type="search" placeholder="Məhsul, yemək, mağaza" aria-label="Axtarış" /></form>
          <a href="#market" className={css.cart}><Icon name="cart" />Səbət</a>
        </header>
        <Bands />
      </div>

      <section className={css.market} id="market">
        <h2>Bir rəfdə hər şey</h2>
        <Shelf />
      </section>

      <section className={css.eat} id="restoran">
        <h2>Şəhərin mətbəxi</h2>
        <ul>{places.map((p) => (
          <li key={p.id}><a href="#restoran"><img src={p.img} alt="" /><span><img src={`/brands/${p.id}.webp`} alt="" /></span><b>{p.name}</b><time>{p.time} dəq</time></a></li>
        ))}</ul>
      </section>

      <div className={css.weft} aria-hidden="true"><Kente id="w1" w={weave} /></div>

      <section className={css.organic} id="orqanik">
        <div><h2>Torpağın öz dadı</h2><p>Orqanik məhsulun yeri ayrıdır. Hər birinin üstündə yetişdiyi rayon yazılır.</p></div>
        <ul>{farm.map((f) => <li key={f.n}><img src={cut(f.n)} alt="" /><b>{f.t}</b><small>{f.f}</small><em>{azn(f.p)}</em></li>)}</ul>
      </section>

      <section className={css.courier} id="kuryer">
        <div className={css.big} aria-hidden="true"><div><i /><Logo /></div></div>
        <div><h2>Ver, aparaq</h2><Parcel /></div>
      </section>

      <section className={css.recipe} id="resept">
        <div className={css.pizza}><img src="/products/pizza.webp" alt="Marqarita pizzası" /></div>
        <div><h2>Marqarita evdə</h2><p>Neçə nəfərsiniz? Ölçünü biz hesablayaq, ərzağı da gətirək.</p><Portions /></div>
      </section>

      <footer className={css.foot}>
        <div className={css.weft} aria-hidden="true"><Kente id="w2" w={weave} /></div>
        <p>Ozio</p>
        <small>Dizayn konseptidir. Qiymətlər, vaxtlar və ünvanlar nümunədir. <a href="/konsept/muellifler">Şəkillərin müəllifləri</a>, <a href="/konsept/variantlar">bütün konseptlər</a></small>
      </footer>
    </main>
  );
}
