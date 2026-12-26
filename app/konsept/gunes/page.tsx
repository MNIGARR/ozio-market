import type { Metadata, Viewport } from "next";
import { Commissioner, Truculenta } from "next/font/google";
import type { CSSProperties } from "react";
import Ring from "./Ring";
import Search from "./Search";
import { Icon, Logo, Pile, azn, cut, type Item } from "../_ui/kit";
import css from "./gunes.module.css";

const head = Truculenta({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--head" });
const body = Commissioner({ subsets: ["latin", "latin-ext"], variable: "--body" });

export const metadata: Metadata = { title: "Günəş | Ozio konsepti", robots: { index: false } };
export const viewport: Viewport = { themeColor: "#5a0f2a" };

const modules = [
  { id: "market", name: "Market", note: "Ərzaq, ət, texnika, geyim" },
  { id: "restoran", name: "Restoranlar", note: "Dönər, pizza, burger" },
  { id: "orqanik", name: "Orqanik", note: "Bağdan və kənddən" },
  { id: "kuryer", name: "Kuryer", note: "Bağlamanı aparırıq" },
  { id: "resept", name: "Reseptlər", note: "Ərzağı ilə birlikdə" },
];

/* Günəşin önündəki yığın: beş moduldan bir-bir nümunə */
const heap: Item[] = [
  { n: "canta", x: 27, y: 25, w: 17, r: -7 }, { n: "dashiki", x: 45, y: 35, w: 18, r: 2 }, { n: "qulaqliq", x: 62, y: 29, w: 13, r: 8 },
  { n: "", src: "/products/kokteyl.webp", x: 40, y: 24, w: 7.500, r: -5 }, { n: "zeytun-yagi", x: 72, y: 15, w: 19 }, { n: "ayi", x: 13.500, y: 14, w: 15, r: -5 },
  { n: "", src: "/products/fri.webp", x: 59, y: 15, w: 13, r: 9 }, { n: "", src: "/products/pizza.webp", x: 28, y: 11, w: 28, r: -3 },
  { n: "", src: "/products/burger.webp", x: 47, y: 4, w: 21, z: 3 }, { n: "basketbol", x: 21, y: 3, w: 12.500, z: 3 }, { n: "nar", x: 68, y: 1, w: 15, z: 4 },
  { n: "stan", x: 80, y: 1, w: 18, r: -3, z: 3 }, { n: "banan", x: 32, y: -1, w: 17, z: 4 }, { n: "coystik", x: 4, y: 1, w: 16, r: -8, z: 3 },
];

const depts: { name: string; note: string; img: string; bg: string; w: number; tone: "dawn" | "dusk" | "leaf"; size: number; y: number }[] = [
  { name: "Ərzaq", note: "Çörək, süd, yumurta, düyü", img: "kruassan", bg: "#ffc23c", w: 86, tone: "dawn", size: 1.150, y: 0 },
  { name: "Meyvə-tərəvəz", note: "Hər səhər təzə gəlir", img: "portagal", bg: "#8c1535", w: 84, tone: "leaf", size: 1, y: 56 },
  { name: "Ət", note: "Mal, quzu, toyuq", img: "et", bg: "#fff4dc", w: 80, tone: "dusk", size: .950, y: 0 },
  { name: "Elektronika", note: "Telefon, planşet, qulaqlıq", img: "qulaqliq", bg: "#ff8a3c", w: 66, tone: "dawn", size: 1.080, y: 56 },
  { name: "İdman", note: "Top, dəbilqə, trenajor", img: "futbol2", bg: "#157f78", w: 74, tone: "dusk", size: .950, y: 0 },
  { name: "Geyim", note: "Gündəlik və bayramlıq", img: "dashiki", bg: "#ffc23c", w: 76, tone: "leaf", size: 1.100, y: 56 },
];

const menu = [
  { dish: "Lülə kabab", place: "Manqalda", img: "/covers/ocaq.webp", time: "35 dəq", price: 11.5 },
  { dish: "Toyuq şaurma", place: "Şaurma №1", img: "/covers/saurma-n1.webp", time: "20 dəq", price: 5.9 },
  { dish: "Pepperoni", place: "Papa Johns", img: "/covers/papa-johns.webp", time: "30 dəq", price: 15 },
  { dish: "Suşi dəsti", place: "Yapon mətbəxi", img: "/covers/susi.webp", time: "40 dəq", price: 24 },
  { dish: "Burger menyu", place: "McDonald’s", img: "/covers/mcdonalds.webp", time: "20 dəq", price: 9.4 },
];

const orbit = [
  { name: "Üzüm yarpağı", amount: "300 q", price: 3.4 }, { name: "Qiymə", amount: "500 q", price: 8.5 }, { name: "Düyü", amount: "100 q", price: .7 },
  { name: "Soğan", amount: "2 ədəd", price: .4 }, { name: "Göyərti", amount: "1 dəstə", price: .8 }, { name: "Qatıq", amount: "300 q", price: 1.3 },
];

/** Sabit toxumlu təsadüfi ulduzlar: server və brauzerdə eyni düzülür */
const sky = Array.from({ length: 90 }, (_, i) => [(i * 733 + 97) % 1440, (i * i * 37 + i * 61) % 400, 1 + (i % 4) * .5]);

/** Üfüqdəki akasiya ağacı */
const Acacia = ({ className }: { className: string }) => (
  <svg viewBox="0 0 300 220" className={className} aria-hidden="true" fill="currentColor">
    <path d="M143 220c6-42 4-70-8-96-10-20-30-33-58-44l5-6c26 8 46 20 60 38 2-20 0-36-6-52l8-3c8 18 11 36 10 56 14-24 34-38 62-46l3 7c-30 12-50 30-58 56-7 26-6 54 0 90Z" />
    <path d="M6 74c10-18 34-24 54-24 8-12 28-18 46-15C120 14 152 6 178 16c20-4 42 4 50 18 24-2 54 8 66 28 2 8-8 11-20 10-20-4-38 2-58 2-22 0-34-8-56-6-20 2-32 10-54 8-18-1-30-8-48-5-16 2-26 10-40 11-10 1-16-2-12-8Z" />
  </svg>
);

export default function Gunes() {
  return (
    <main className={`${css.page} ${head.variable} ${body.variable}`}>
      <section className={css.hero} id="top">
        <header className={css.top}>
          <a href="#top" aria-label="Ozio, başlanğıc"><Logo className={css.logo} /></a>
          <span><Icon name="pin" />Bakı, Nizami küçəsi</span>
          <a href="#market"><Icon name="cart" />Səbət</a>
        </header>
        <h1>Nə axtarsan, <span>Ozio-da</span></h1>
        <Search />
        <div className={css.scene}>
          <Ring className={css.sun} tone="dusk" rows={3} inner={41.500} />
          <i className={css.disc} />
          <Acacia className={css.tree1} /><Acacia className={css.tree2} />
          <svg className={css.dune} viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><path fill="#a31c22" d="M0 120C220 30 420 60 640 110s460 60 800-40v190H0Z" /><path fill="#7a1228" d="M0 170c260-60 500-20 760 10s460 0 680-60v140H0Z" /></svg>
          <Pile className={css.heap} items={heap} />
          <svg className={css.dune} data-front viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path fill="#4a0b22" d="M0 60c240-50 460-40 720-10s500 30 720-20v90H0Z" /></svg>
        </div>
        <nav className={css.modules} aria-label="Modullar">{modules.map((m) => <a key={m.id} href={`#${m.id}`}><b>{m.name}</b><small>{m.note}</small></a>)}</nav>
      </section>

      <section className={css.market} id="market">
        <h2>Bir marketin içində altı mağaza</h2>
        <ul>
          {depts.map((d) => (
            <li key={d.name} style={{ "--size": d.size, "--drop": `${d.y}px` } as CSSProperties}><a href="#market">
              <span className={css.bead} style={{ background: `radial-gradient(circle, ${d.bg} 0 57%, transparent 57.500%)` }}><Ring tone={d.tone} rows={3} inner={39} /><img src={cut(d.img)} alt="" style={{ width: `${d.w}%` }} /></span>
              <b>{d.name}</b><small>{d.note}</small>
            </a></li>
          ))}
        </ul>
      </section>

      <section className={css.eat} id="restoran">
        <div><h2>Ac qalma, axşam düşür</h2><p>Kababxanadan suşiyə qədər sevdiyin yerlər. Seç, isti-isti gətirək.</p><a href="#restoran" className={css.go}>Bütün restoranlar<Icon name="arrow" /></a></div>
        <ul>
          {menu.map((m) => (
            <li key={m.dish}><a href="#restoran">
              <img src={m.img} alt="" /><span><b>{m.dish}</b><small>{m.place}</small></span><time><Icon name="clock" size={20} />{m.time}</time><em>{azn(m.price)}</em>
            </a></li>
          ))}
        </ul>
      </section>

      <section className={css.organic} id="orqanik">
        <svg className={css.hill} viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true"><path fill="#5b8a2a" d="M0 90C300-20 620 10 900 70s400 40 540-10v140H0Z" /><path fill="#3f6d22" d="M0 150c300-70 640-50 900-10s380 20 540-20v80H0Z" /></svg>
        <div className={css.orgText}><h2>Səhər bağda, günorta süfrədə</h2><p>Orqanik məhsullar ayrıca moduldur. Hər məhsulun hansı rayondan gəldiyi üstündə yazılır.</p></div>
        <ul>
          {[{ n: "nar", t: "Nar", f: "Göyçay", p: 3.6 }, { n: "bal", t: "Dağ balı", f: "Qax", p: 24 }, { n: "kok", t: "Yerkökü", f: "Qusar", p: 1.8 }, { n: "alma", t: "Alma", f: "Quba", p: 2.4 }, { n: "zeytun-yagi", t: "Zeytun yağı", f: "Abşeron", p: 16.5 }].map((o) => (
            <li key={o.n}><img src={cut(o.n)} alt="" /><span><b>{o.t}</b><small>{o.f}</small><em>{azn(o.p)}</em></span></li>
          ))}
        </ul>
      </section>

      <section className={css.courier} id="kuryer">
        <div className={css.stars} aria-hidden="true"><svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMin slice">{sky.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? "#ffe9b8" : "#ffc23c"} />)}</svg></div>
        <div className={css.ride}><h2>Gecə də yoldadır</h2><p>Açar, sənəd, gül, hədiyyə. Bağlamanı qapıdan götürür, qapıya verir.</p></div>
        <ol>
          <li><small>Haradan</small><b>28 May, Azadlıq pr. 12</b></li>
          <li><small>Haraya</small><b>Yasamal, Şərifzadə 40</b></li>
          <li><small>Çatır</small><b>22:40, qiymət {azn(4.5)}</b></li>
        </ol>
        <div className={css.moto} aria-hidden="true"><i /><Logo /></div>
        <svg className={css.way} viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true"><path fill="#3a0d2a" d="M0 60C400 20 1000 20 1440 60v110H0Z" /><path d="M0 116C400 78 1000 78 1440 116" fill="none" stroke="#ffc23c" strokeWidth="6" strokeDasharray="60 44" /></svg>
      </section>

      <section className={css.recipe} id="resept">
        <h2>Bu gün dolma günüdür</h2>
        <p>Resepti aç, ərzağı bir toxunuşla səbətə at. 4 nəfərlik, 1 saat 20 dəqiqə.</p>
        <div className={css.table}>
          <Ring className={css.big} tone="dawn" rows={4} inner={36} />
          <img src="/dishes/dolma.webp" alt="Yarpaq dolması" />
          <ul>{orbit.map((o) => <li key={o.name}><b>{o.name}</b><small>{o.amount}, {azn(o.price)}</small></li>)}</ul>
        </div>
        <button type="button" className={css.go}><Icon name="cart" />6 məhsulu səbətə at, {azn(orbit.reduce((s, o) => s + o.price, 0))}</button>
      </section>

      <footer className={css.foot}>
        <Logo className={css.logo} />
        <p>Səhərdən gecəyə, uşaqdan nənəyə</p>
        <small>Dizayn konseptidir. Qiymətlər, vaxtlar və ünvanlar nümunədir. <a href="/konsept/muellifler">Şəkillərin müəllifləri</a>, <a href="/konsept/variantlar">bütün konseptlər</a></small>
      </footer>
    </main>
  );
}
