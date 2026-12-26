import Link from "next/link";
import HeroAddress from "@/components/shop/HeroAddress";
import { Mark, type Tone } from "@/components/shop/PageHead";
import ProductCard from "@/components/shop/ProductCard";
import Rail, { VenueRail } from "@/components/shop/Rail";
import VenueLogo from "@/components/shop/VenueLogo";
import css from "@/components/shop/Home.module.css";
import shop from "@/components/shop/Shop.module.css";
import { catalog, tags, venueOf, venues, type Venue } from "@/lib/catalog";
import { ozio } from "@/lib/site";

const offers: { tone: Tone; href: string; name: string; text: string }[] = [
  { tone: "kupon", href: "/kupon", name: "İlk sifarişə 20%", text: "SALAM20 kodu ilə, 15 ₼-dan" },
  { tone: "plus", href: "/plus", name: "OZİO Plus", text: "Alış edin, keşbek yığın" },
  { tone: "onlar", href: "/onlar", name: "OZİO 10-lar", text: "Ayda 9 alışa bir kupon" },
];
/** Qarışıq sıra: restoran da, mağaza da ilk baxışdan görünsün */
const kinds = "supermarket burger pizza kofe elektronika doner kosmetika susi gul desert heyvan milli usaq toyuq idman dunya ev saglam kitab dukan".split(" ");

const pick = (ids: string) => ids.split(" ").map((id) => venueOf(id)!);
const tagged = (...ids: string[]) => venues.filter((v) => ids.some((id) => v.tags.includes(id)));
const byRate = (list: Venue[]) => [...list].sort((a, b) => b.rate - a.rate);

export default function Home() {
  const global = pick("mcdonalds samsung starbucks ikea kfc adidas papa-johns sephora burger-king xiaomi dominos decathlon subway pizza-hut loccitane costa cinnabon dunkin baskin");
  const fastest = [...venues].sort((a, b) => a.time[1] - b.time[1] || b.rate - a.rate).slice(0, 10);
  // Hər məkandan bir endirimli məhsul: sıra bir mağaza ilə dolmasın
  const sale = pick("mcdonalds samsung papa-johns adidas starbucks market tiflis sephora baskin decathlon samfi ikea bombey texno gul").flatMap((v) => catalog.filter((p) => p.venue === v.id && p.was && !p.out).slice(0, 1));
  return (
    <div className={shop.page}>
      <section className={css.top}>
        <div className={css.hero} data-tone="market">
          <div>
            <h1>{ozio.slogan}</h1>
            <p>Yemək, bazarlıq, telefon, krem, gül: sevdiyiniz markalar və yaxınlıqdakı mağazalar bir yerdə.</p>
            <HeroAddress />
          </div>
          <img src="/hero.webp" alt="" width={1170} height={577} fetchPriority="high" />
        </div>
        <ul className={css.offers}>{offers.map((o) => <li key={o.href} data-tone={o.tone}><Mark tone={o.tone} /><div><h2><Link href={o.href}>{o.name}</Link></h2><p>{o.text}</p></div></li>)}</ul>
      </section>

      <Rail title="Nə axtarırsınız?" size="small">
        {kinds.map((id) => tags.find((t) => t.id === id)!).map((t) => (
          <li key={t.id}><Link className={shop.kind} href={`/${t.kind === "restoran" ? "restoranlar" : "magazalar"}?nov=${t.id}`}><i><img src={t.image} alt="" width={480} height={360} /></i>{t.name}</Link></li>
        ))}
      </Rail>

      <Rail title="Dünya markaları">
        {global.map((v) => <li key={v.id} className={css.brand}><Link href={`/mekan/${v.id}`}><VenueLogo venue={v} />{v.name}</Link><span>{v.time.join("–")} dəq</span></li>)}
      </Rail>
      <VenueRail title="Ən tez çatanlar" venues={fastest} />
      <VenueRail title="Soyuducunu doldurun" href="/magazalar?nov=supermarket" venues={tagged("supermarket", "dukan")} />
      <Rail title="Bu gün endirimdə">{sale.map((p) => <ProductCard key={p.id} product={p} view="tile" showVenue />)}</Rail>
      <VenueRail title="Burger, toyuq, pizza" href="/restoranlar" venues={pick("mcdonalds papa-johns kfc burger-king dominos subway pizza-hut burgerxana pizza-evi xirt")} />
      <VenueRail title="Yeməkdən başqa hər şey" href="/magazalar" venues={pick("samsung sephora ikea adidas pence gul xiaomi oyuncaq decathlon loccitane vereq texno")} />
      <VenueRail title="Kofe və şirniyyat" href="/restoranlar?nov=desert" venues={byRate(tagged("kofe", "desert"))} />
      <VenueRail title="OZİO tərəfdaşları" venues={venues.filter((v) => v.brand === "ozio")} />
      <VenueRail title="OZİO-da yeni" href="/restoranlar?nov=dunya" venues={venues.filter((v) => v.isNew)} />
    </div>
  );
}
