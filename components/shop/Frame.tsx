"use client";

import Form from "next/form";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { productOf, venues } from "@/lib/catalog";
import { addressText, money, totalsOf } from "@/lib/order";
import { ozio, social } from "@/lib/site";
import { useStore } from "@/lib/store";
import AddressDialog from "./AddressDialog";
import AuthDialog from "./Auth";
import ProductDialog from "./ProductDialog";
import ThemeToggle from "./ThemeToggle";
import { Icon } from "./ui";
import css from "./Frame.module.css";
import ui from "./ui.module.css";

const DialogContext = createContext<{ openProduct: (id: string) => void; openAddress: (id?: string) => void }>({ openProduct: () => {}, openAddress: () => {} });
export const useDialogs = () => useContext(DialogContext);

const sections = [
  { href: "/", name: "Kəşf et" },
  { href: "/restoranlar", name: "Restoranlar" },
  { href: "/magazalar", name: "Mağazalar" },
  { href: "/reseptler", name: "Reseptlər" },
  { href: "/kuryer", name: "Kuryer" },
  { href: "/kupon", name: "Kuponlar" },
  { href: "/plus", name: "OZİO Plus" },
  { href: "/qehremanlar", name: "Qəhrəmanlar" },
  { href: "/onlar", name: "OZİO 10-lar" },
  { href: "/komek", name: "Kömək" },
];
const tabs = [
  { href: "/", name: "Kəşf et", icon: "home" },
  { href: "/restoranlar", name: "Restoranlar", icon: "fork" },
  { href: "/magazalar", name: "Mağazalar", icon: "store" },
  { href: "/sifarisler", name: "Sifarişlər", icon: "receipt" },
  { href: "/profil", name: "Profil", icon: "user" },
] as const;

/** Suspense içində input dəyişdirilmir: hidratasiya başlamamış yazılan sorğu da qalır. */
function SearchInput() {
  const ref = useRef<HTMLInputElement>(null);
  const path = usePathname();
  useEffect(() => {
    const sync = () => {
      const input = ref.current;
      if (!input || document.activeElement === input) return;
      const query = new URLSearchParams(location.search).get("q");
      if (query !== null) input.value = query;
      else if (path !== "/axtar") input.value = "";
    };
    // Fokuslanmış və ya ilk HTML-də yazılmış mətnin üstündən yazma.
    if (!ref.current?.value || path === "/axtar") sync();
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, [path]);
  return <input ref={ref} type="search" name="q" placeholder="Məkan, məhsul və ya resept axtar" aria-label="Axtarış" enterKeyHint="search" />;
}

/** Bütün mağaza səhifələrinin ortaq hissəsi: başlıq, axtarış, pəncərələr, footer */
export default function Frame({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { lines, addresses, address, user, name } = useStore();
  const [product, setProduct] = useState("");
  const [editing, setEditing] = useState<{ id?: string } | null>(null);
  const [joining, setJoining] = useState(false);

  const totals = venues.map((v) => totalsOf(v, lines));
  const count = totals.reduce((n, t) => n + t.count, 0);
  const sum = totals.reduce((n, t) => n + t.items, 0);
  const place = addresses.find((a) => a.id === address);
  const item = productOf(product);
  const at = (href: string) => ((path === href || (href !== "/" && path.startsWith(href + "/"))) ? "page" : undefined);
  // Hesaba girməyibsə, profil düyməsi giriş pəncərəsini açır. Yeni vərəqdə açılanda bunu profil səhifəsi özü soruşur.
  const guest = !user && path !== "/profil";
  const profile = {
    "aria-haspopup": guest ? ("dialog" as const) : undefined,
    onClick: (e: React.MouseEvent) => {
      if (!guest || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      setJoining(true);
    },
  };
  const logo = <img src="/logo.png" alt={ozio.name} width={290} height={128} />;

  return (
    <DialogContext value={{ openProduct: setProduct, openAddress: (id) => setEditing({ id }) }}>
      <a href="#esas" className={css.skip}>Əsas məzmuna keç</a>
      <header className={css.top}>
        <div className={css.bar}>
          <Link href="/" className={css.logo}>{logo}</Link>
          <button type="button" className={css.address} onClick={() => setEditing({})}>
            <Icon name="pin" /><span>{place ? addressText(place) : "Ünvan əlavə et"}</span>
          </button>
          <Form action="/axtar" className={`${ui.search} ${css.search}`} role="search">
            <button type="submit" className={css.searchSubmit} aria-label="Axtar"><Icon name="search" /></button>
            <SearchInput />
          </Form>
          <Link href="/sifarisler" className={css.orders} aria-current={at("/sifarisler")} aria-label="Sifarişlər" title="Sifarişlər"><Icon name="receipt" /><span>Sifarişlər</span></Link>
          <ThemeToggle />
          <Link href="/profil" className={`${ui.round} ${css.me}`} data-on={user ? "" : undefined} aria-current={at("/profil")} aria-label="Profil" title="Profil" {...profile}>{user && name ? name[0].toLocaleUpperCase("az") : <Icon name="user" />}</Link>
          <Link href="/sebet" id="sebet-duymesi" className={css.basket} aria-label={`Səbət, ${count} məhsul, ${money(sum)}`}><Icon name="bag" /><span>{count ? money(sum) : "Səbət"}</span></Link>
        </div>
        <nav className={css.nav} aria-label="Bölmələr">
          {sections.map((s) => <Link key={s.href} href={s.href} aria-current={at(s.href)}>{s.name}</Link>)}
        </nav>
      </header>

      <main id="esas" className={css.main}>{children}</main>

      <footer className={css.foot}>
        <div>
          <div>
            <Link href="/" className={css.logo}>{logo}</Link>
            <p>{ozio.slogan}</p>
            <a href={ozio.app} className={ui.btn} target="_blank" rel="noreferrer">Tətbiqi yüklə</a>
          </div>
          <nav aria-label="Alt menyu">
            <h2>Bölmələr</h2>
            <ul className={css.links}>{sections.map((s) => <li key={s.href}><Link href={s.href}>{s.name}</Link></li>)}</ul>
          </nav>
          <div>
            <h2>Əlaqə</h2>
            <ul>
              <li><a href={`tel:${ozio.phone.replace(/ /g, "")}`}>{ozio.phone}</a></li>
              <li><a href={`mailto:${ozio.email}`}>{ozio.email}</a></li>
              <li><a href={ozio.partnerForm} target="_blank" rel="noreferrer">Tərəfdaş ol</a></li>
              <li><Link href="/sekiller">Şəkillərin müəllifləri</Link></li>
            </ul>
          </div>
          <div>
            <h2>Bizi izləyin</h2>
            <p className={css.social}>
              {social.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} title={s.name}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d={s.icon} /></svg>
                  {s.mark && <b aria-hidden="true">{s.mark}</b>}
                </a>
              ))}
            </p>
          </div>
        </div>
      </footer>

      <nav className={css.tabs} aria-label="Əsas menyu">
        {tabs.map((t) => <Link key={t.href} href={t.href} aria-current={at(t.href)} {...(t.href === "/profil" && profile)}><Icon name={t.icon} />{t.name}</Link>)}
      </nav>

      {item && <ProductDialog key={item.id} product={item} onClose={() => setProduct("")} />}
      {editing && <AddressDialog key={editing.id ?? "hamisi"} edit={editing.id} onClose={() => setEditing(null)} />}
      {joining && <AuthDialog onClose={() => setJoining(false)} />}
    </DialogContext>
  );
}
