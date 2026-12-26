import type { Metadata, Viewport } from "next";
import { Inter, Nunito } from "next/font/google";
import type { ReactNode } from "react";
import { ozio } from "@/lib/site";
import { Logo } from "./_ui/kit";
import css from "./ozio.module.css";

const head = Nunito({ subsets: ["latin", "latin-ext"], weight: ["900"], variable: "--head" });
const body = Inter({ subsets: ["latin", "latin-ext"], variable: "--body" });

export const metadata: Metadata = { title: "Ozio: nə axtarsan, Ozio-da!", description: "Ailənizin, işinizin və gündəlik həyatınızın bütün ehtiyacları bir platformada.", robots: { index: false } };
export const viewport: Viewport = { themeColor: "#fdf3ee" };

const line = {
  grid: <g fill="currentColor" stroke="none">{[3, 10, 17].flatMap((y) => [3, 10, 17].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="4.600" height="4.600" rx="1" />))}</g>,
  down: <path d="m6 9.500 6 6 6-6" />,
  search: <><circle cx="10.500" cy="10.500" r="7" /><path d="m16 16 5 5" /></>,
  heart: <path d="M12 20.500S3 15 3 8.800A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9 2.300C21 15 12 20.500 12 20.500Z" />,
  bell: <path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15L6 17Zm4 4h4M12 5V3" />,
  user: <><circle cx="12" cy="7.500" r="4" /><path d="M4.500 21v-1.500a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5V21Z" /></>,
  cart: <><path d="M2.500 4h3l2.800 11.500h10.400L21 7H6.300" /><circle cx="9.500" cy="19.500" r="1.600" /><circle cx="17.500" cy="19.500" r="1.600" /></>,
  bag: <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Zm5.500-2V5.500A1.500 1.500 0 0 1 10 4h4a1.500 1.500 0 0 1 1.500 1.500V7M3 12h6l1.500 2h3l1.500-2h6" />,
  arrow: <path d="M4 12h16m-6.500-6.500L20 12l-6.500 6.500" />,
  truck: <><path d="M4.500 17H2V5h12v12H9.500M14 9h4.500L22 13v4h-1.500M14 17h1.500" /><circle cx="7" cy="17.500" r="2.300" /><circle cx="18" cy="17.500" r="2.300" /></>,
  shield: <path d="M12 2.500 20 5v6.500c0 5-3.500 8.300-8 10-4.500-1.700-8-5-8-10V5l8-2.500ZM8.500 12l2.500 2.500 4.500-5" />,
  percent: <><circle cx="12" cy="12" r="9.500" /><path d="m15.500 8.500-7 7" /><circle cx="9" cy="9.300" r="1.300" /><circle cx="15" cy="14.700" r="1.300" /></>,
  support: <path d="M5 14v-3a7 7 0 0 1 14 0v3M5 12.500H3.500A1.500 1.500 0 0 0 2 14v2a1.500 1.500 0 0 0 1.500 1.500H6v-5H5Zm14 0h1.500A1.500 1.500 0 0 1 22 14v2a1.500 1.500 0 0 1-1.500 1.500H18v-5h1Zm-1 5c0 2.500-1.500 3.500-4.500 3.500" />,
  chef: <path d="M7 20.500v-7a4.500 4.500 0 1 1 .5-8.900 5 5 0 0 1 9 0 4.500 4.500 0 1 1 .5 8.900v7H7Zm0-3.500h10" />,
  leaf: <path d="M4 20c0 0 2-6 9-10M5.500 17.500C1.500 9 9 3.500 20.500 3.500c.5 11.500-6 18.500-15 14Z" />,
  scooter: <><circle cx="5.500" cy="18" r="3" /><circle cx="18.500" cy="18" r="3" /><path d="M8.500 18h6c0-3 1.500-4.500 3.500-5L15.500 4H13M9 18c0-4-2-5-5.500-5 .5-2.500 2-3.500 4-3.500h3.500L12.500 14h4" /></>,
  book: <path d="M12 6C9.500 4 6 3.800 2.500 4v15c3.500-.2 7 0 9.500 2 2.500-2 6-2.200 9.500-2V4C18 3.800 14.500 4 12 6Zm0 0v15M5.500 8c1.500 0 2.500.2 3.500.7M5.500 11.500c1.500 0 2.500.2 3.500.7M5.500 15c1.500 0 2.500.2 3.500.7M18.500 8c-1.500 0-2.500.2-3.500.7M18.500 11.500c-1.500 0-2.500.2-3.500.7M18.500 15c-1.500 0-2.500.2-3.500.7" />,
  home: <path d="M3 10.500 12 3l9 7.500V21H3V10.500ZM12 17.500s-3.500-2-3.500-4.500A1.900 1.900 0 0 1 12 12a1.900 1.900 0 0 1 3.500 1c0 2.500-3.500 4.500-3.500 4.500Z" />,
  people: <><circle cx="12" cy="7.500" r="3.300" /><path d="M6.500 20.500V17a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v3.500h-11Z" /><circle cx="4.500" cy="8" r="2" /><circle cx="19.500" cy="8" r="2" /><path d="M4 18H1.500v-2.500A3 3 0 0 1 4.500 12.500M20 18h2.500v-2.500a3 3 0 0 0-3-3" /></>,
  gift: <path d="M3 8h18v4.500H3V8Zm1.500 4.500h15V21h-15v-8.500ZM12 8v13M12 8S6 8 6 5s4.500-2.500 6 3c1.500-5.500 6-6 6-3s-6 3-6 3Z" />,
};
type Name = keyof typeof line;
const Ico = ({ n, w = 2 }: { n: Name; w?: number }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{line[n]}</svg>;

const cats = [["Ərzaq", "ərzaq"], ["Meyvə-tərəvəz", "meyvə"], ["Ət məhsulları", "ət"], ["Elektronika", "telefon"], ["İdman", "top"], ["Geyim", "ayaqqabı"]];
const nav = [["Marketplace", "/magazalar"], ["Restoranlar", "/restoranlar"], ["Organic", "/mekan/goyerti"], ["Courier", "#courier"], ["Reseptlər", "#reseptler"]];
const perks: [Name, string][] = [["truck", "Sürətli çatdırılma"], ["shield", "Etibarlı alış-veriş"], ["percent", "Sərfəli təkliflər"], ["support", "24/7 dəstək"]];
const cards: { id: string; name: string; icon: Name; img: string; href: string; text: ReactNode }[] = [
  { id: "marketplace", name: "Marketplace", icon: "cart", img: "basket", href: "/magazalar", text: <>Ərzaq, elektronika, <br />geyim, ev və daha çox</> },
  { id: "restoranlar", name: "Restoranlar", icon: "chef", img: "burger", href: "/restoranlar", text: <>KFC, McDonald’s, <br />dönər, pizza və <br />digər restoranlar</> },
  { id: "organic", name: "Organic", icon: "leaf", img: "crate", href: "/mekan/goyerti", text: <>Təbii, yerli və <br />təzə məhsullar</> },
  { id: "courier", name: "Courier", icon: "scooter", img: "courier", href: "#courier", text: <>Sürətli və etibarlı <br />çatdırılma xidməti</> },
  { id: "reseptler", name: "Reseptlər", icon: "book", img: "bowl", href: "#reseptler", text: <>Milli və dünya mətbəxindən <br />dadlı reseptlər</> },
];
const values: [Name, ReactNode][] = [["home", <>Ailəniz üçün <br />rahatlıq</>], ["people", <>Hər nəsil üçün <br />asan istifadə</>], ["leaf", <>Yerli və <br />təbii seçim</>], ["gift", <>Xüsusi <br />kampaniyalar</>]];

export default function Page() {
  return (
    <div className={`${css.frame} ${head.variable} ${body.variable}`}><main className={css.page}>
      <header className={css.top}>
        <a href="/konsept" className={css.brand}><Logo className={css.logo} /></a>
        <p className={css.motto}><span>Hər anınızda <br />qayğınızdayıq</span><Ico n="heart" w={1.900} /></p>
        <details className={css.cats}>
          <summary><Ico n="grid" />Bütün kateqoriyalar<Ico n="down" w={2.600} /></summary>
          <ul>{cats.map(([name, q]) => <li key={name}><a href={`/axtar?q=${encodeURIComponent(q)}`}>{name}</a></li>)}</ul>
        </details>
        <nav className={css.nav} aria-label="Əsas menyu">{nav.map(([name, href]) => <a key={name} href={href}>{name}</a>)}</nav>
        <a className={css.corp} href="#korporativ"><Ico n="bag" />Korporativ</a>
        <div className={css.tools}>
          <a href="#axtar" aria-label="Axtarış"><Ico n="search" w={2.300} /></a>
          <a href="/profil" aria-label="Sevimlilər"><Ico n="heart" w={2.200} /></a>
          <a href="/sifarisler" aria-label="Bildirişlər" data-dot><Ico n="bell" w={2.200} /></a>
          <a href="/profil" aria-label="Profil"><Ico n="user" w={2.200} /></a>
        </div>
        <a className={css.cart} href="/sebet" aria-label="Səbət, 3 məhsul"><Ico n="cart" w={2.200} /><b>3</b></a>
      </header>

      <section className={css.hero}>
        <picture><source media="(max-width: 1000px)" srcSet="/konsept/esas/aile-telefon.webp" /><img src="/konsept/esas/aile.webp" alt="Üç nəsil bir süfrədə, planşetdə Ozio-ya baxır" className={css.photo} /></picture>
        <div className={css.say}>
          <h1>Nə axtarsan, <br /><em>Ozio-da!<svg viewBox="0 0 146 42" aria-hidden="true"><path d="M4 5c40 32 98 32 138 0-28 48-110 48-138 0Z" fill="#fba313" stroke="#fba313" strokeWidth="6" strokeLinejoin="round" /></svg></em></h1>
          <p>Ailənizin, işinizin və gündəlik həyatınızın <br />bütün ehtiyacları bir platformada.</p>
        </div>
        <form className={css.search} action="/axtar" role="search">
          <Ico n="search" w={2.600} /><input id="axtar" name="q" type="search" placeholder="Məhsul, restoran, resept və ya kateqoriya axtarın..." aria-label="Axtarış" /><button type="submit">Axtar<Ico n="arrow" w={2.200} /></button>
        </form>
        <ul className={css.perks}>{perks.map(([i, t]) => <li key={t}><Ico n={i} />{t}</li>)}</ul>
      </section>

      <section className={css.cards} aria-label="Bölmələr">
        {cards.map((c) => (
          <a key={c.id} id={c.id} href={c.href} className={css.card} data-id={c.id}>
            <img src={`/konsept/esas/${c.img}.webp`} alt="" />
            {c.id === "courier" && <svg viewBox="0 0 60 56" className={css.speed} aria-hidden="true" strokeWidth="2" strokeLinecap="round"><path stroke="#7fb4ea" d="M22 3h16M2 9h20M10 32h18M18 54h22" /><path stroke="#3f82d6" d="M26 30h20M15 40h42M34 53h22" /></svg>}
            <Ico n={c.icon} /><h2>{c.name}</h2><p>{c.text}</p><i><Ico n="arrow" w={2.600} /></i>
          </a>
        ))}
      </section>

      <section className={css.bottom}>
        <a className={css.firm} id="korporativ" href={`mailto:${ozio.email}`}>
          <img src="/konsept/esas/building.webp" alt="" /><h2><Ico n="bag" />Korporativ həllər</h2><p>Şirkətlər üçün xüsusi alış-veriş, <br />təminat və çatdırılma imkanları.</p><i><Ico n="arrow" w={2.600} /></i>
        </a>
        <ul className={css.values}>{values.map(([i, t], k) => <li key={k} data-leaf={i === "leaf" || undefined}><Ico n={i} />{t}</li>)}</ul>
        <div className={css.app}>
          <img src="/konsept/esas/phone.webp" alt="" />
          <h2>Ozio tətbiqi <br />həmişə sizinlə!</h2>
          <div>
            <a href={ozio.app}><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.960-1.040-2.040.027-3.910 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.090 1.013 1.454 2.208 3.090 3.792 3.039 1.520-.065 2.090-.987 3.935-.987 1.831 0 2.350.987 3.960.948 1.637-.026 2.676-1.480 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.220-4.857-.026-3.040 2.480-4.494 2.597-4.559-1.429-2.090-3.623-2.324-4.390-2.376-2-.156-3.675 1.090-4.610 1.090zM15.530 3.830c.843-1.012 1.400-2.427 1.245-3.830-1.207.052-2.662.805-3.532 1.818-.780.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" /></svg><span>App Store-dan <br />yükləyin</span></a>
            <a href={ozio.app}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#19b5f1" d="M4 2.500v19L13.500 12Z" /><path fill="#2fd06f" d="M4 2.500 13.500 12l3-3Z" /><path fill="#f43f4f" d="m4 21.500 9.500-9.500 3 3Z" /><path fill="#fdc62f" d="m16.500 9 5 3-5 3-3-3Z" /></svg><span>Google Play-də <br />əldə edin</span></a>
          </div>
        </div>
      </section>
    </main></div>
  );
}
