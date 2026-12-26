"use client";

import Form from "next/form";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, createContext, useContext, useState } from "react";
import { productOf, venues } from "@/lib/catalog";
import { addressText, money, totalsOf } from "@/lib/order";
import { DEMO, ozio, social } from "@/lib/site";
import { useStore } from "@/lib/store";
import AddressDialog from "./AddressDialog";
import ProductDialog from "./ProductDialog";
import ThemeToggle from "./ThemeToggle";
import { Icon } from "./ui";
import css from "./Frame.module.css";

const DialogContext = createContext<{ openProduct: (id: string) => void; openAddress: (id?: string) => void }>({ openProduct: () => {}, openAddress: () => {} });
export const useDialogs = () => useContext(DialogContext);

const sections = [
  { href: "/", name: "Kəşf et" },
  { href: "/restoranlar", name: "Restoranlar" },
  { href: "/magazalar", name: "Mağazalar" },
  { href: "/kupon", name: "Kuponlar" },
  { href: "/plus", name: "Ozio Plus" },
  { href: "/onlar", name: "Ozio 10-lar" },
  { href: "/komek", name: "Kömək" },
];
const tabs = [
  { href: "/", name: "Kəşf et", icon: "home" },
  { href: "/restoranlar", name: "Restoranlar", icon: "fork" },
  { href: "/magazalar", name: "Mağazalar", icon: "store" },
  { href: "/sifarisler", name: "Sifarişlər", icon: "receipt" },
  { href: "/profil", name: "Profil", icon: "user" },
] as const;

const SearchInput = ({ value = "" }: { value?: string }) => (
  <input key={value} type="search" name="q" defaultValue={value} placeholder="Məkan və ya məhsul axtar" aria-label="Axtarış" enterKeyHint="search" />
);
const SearchValue = () => <SearchInput value={useSearchParams().get("q") ?? ""} />;

/** Bütün mağaza səhifələrinin ortaq hissəsi: başlıq, axtarış, pəncərələr, footer */
export default function Frame({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { lines, addresses, address } = useStore();
  const [product, setProduct] = useState("");
  const [editing, setEditing] = useState<{ id?: string } | null>(null);

  const totals = venues.map((v) => totalsOf(v, lines));
  const count = totals.reduce((n, t) => n + t.count, 0);
  const sum = totals.reduce((n, t) => n + t.items, 0);
  const place = addresses.find((a) => a.id === address);
  const item = productOf(product);
  const at = (href: string) => (path === href ? "page" : undefined);
  const logo = <img src="/logo.png" alt={ozio.name} width={290} height={128} />;

  return (
    <DialogContext value={{ openProduct: setProduct, openAddress: (id) => setEditing({ id }) }}>
      <a href="#esas" className={css.skip}>Əsas məzmuna keç</a>
      {DEMO && <p className={css.demo}>Təqdimat nümunəsidir: markalar, qiymətlər və reytinqlər göstəriş üçündür, sifariş göndərilmir.</p>}
      <header className={css.top}>
        <div className={css.bar}>
          <Link href="/" className={css.logo}>{logo}</Link>
          <button type="button" className={css.address} onClick={() => setEditing({})}>
            <Icon name="pin" /><span>{place ? addressText(place) : "Ünvan əlavə et"}</span>
          </button>
          <Form action="/axtar" className={css.search} role="search">
            <Icon name="search" />
            <Suspense fallback={<SearchInput />}><SearchValue /></Suspense>
          </Form>
          <Link href="/sifarisler" className={css.quiet} aria-current={at("/sifarisler")}><Icon name="receipt" />Sifarişlər</Link>
          <Link href="/profil" className={css.quiet} aria-current={at("/profil")}><Icon name="user" />Profil</Link>
          <ThemeToggle />
          <Link href="/sebet" className={css.basket} aria-label={`Səbət, ${count} məhsul, ${money(sum)}`}><Icon name="bag" /><span>{count ? money(sum) : "Səbət"}</span></Link>
        </div>
        <nav className={css.nav} aria-label="Bölmələr">
          {sections.map((s) => <Link key={s.href} href={s.href} aria-current={at(s.href)}>{s.name}</Link>)}
        </nav>
      </header>

      <main id="esas" className={css.main}>{children}</main>

      <footer className={css.foot}>
        <div>
          <Link href="/" className={css.logo}>{logo}</Link>
          <p>{ozio.slogan}</p>
          <a href={ozio.app} target="_blank" rel="noreferrer">Tətbiqi yüklə</a>
        </div>
        <nav aria-label="Alt menyu">
          <h2>Bölmələr</h2>
          {sections.map((s) => <Link key={s.href} href={s.href}>{s.name}</Link>)}
        </nav>
        <div>
          <h2>Əlaqə</h2>
          <a href={`tel:${ozio.phone.replace(/ /g, "")}`}>{ozio.phone}</a>
          <a href={`mailto:${ozio.email}`}>{ozio.email}</a>
          <a href={ozio.partnerForm} target="_blank" rel="noreferrer">Tərəfdaş ol</a>
          <Link href="/sekiller">Şəkillərin müəllifləri</Link>
        </div>
        <div>
          <h2>Bizi izləyin</h2>
          {social.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.name}</a>)}
        </div>
      </footer>

      <nav className={css.tabs} aria-label="Əsas menyu">
        {tabs.map((t) => <Link key={t.href} href={t.href} aria-current={at(t.href)}><Icon name={t.icon} />{t.name}</Link>)}
      </nav>

      {item && <ProductDialog key={item.id} product={item} onClose={() => setProduct("")} />}
      {editing && <AddressDialog key={editing.id ?? "hamisi"} edit={editing.id} onClose={() => setEditing(null)} />}
    </DialogContext>
  );
}
