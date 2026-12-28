import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import Rail, { VenueRail } from "@/components/shop/Rail";
import RecipeCard from "@/components/shop/RecipeCard";
import recipeCss from "@/components/shop/Recipes.module.css";
import { recipes } from "@/lib/recipes";
import HomeHero from "@/components/shop/HomeHero";
import VenueLogo from "@/components/shop/VenueLogo";
import css from "@/components/shop/Home.module.css";
import shop from "@/components/shop/Shop.module.css";
import { catalog, tags, venueOf, venues, type Venue } from "@/lib/catalog";

/** Qarışıq sıra: restoran da, mağaza da ilk baxışdan görünsün */
const kinds = "supermarket burger pizza kofe elektronika doner kosmetika susi gul desert heyvan milli usaq toyuq idman dunya ev saglam kitab dukan".split(" ");

const pick = (ids: string) => ids.split(" ").map((id) => venueOf(id)!);
const tagged = (...ids: string[]) => venues.filter((v) => ids.some((id) => v.tags.includes(id)));
const byRate = (list: Venue[]) => [...list].sort((a, b) => b.rate - a.rate);

export default function Home() {
  const global = pick("mcdonalds starbucks ikea kfc adidas papa-johns sephora burger-king dominos decathlon subway pizza-hut loccitane costa cinnabon dunkin baskin");
  const fastest = [...venues].sort((a, b) => a.time[1] - b.time[1] || b.rate - a.rate).slice(0, 10);
  // Hər məkandan bir endirimli məhsul: sıra bir mağaza ilə dolmasın
  const sale = pick("mcdonalds ispace papa-johns adidas starbucks market tiflis sephora baskin decathlon samfi ikea bombey gul").flatMap((v) => catalog.filter((p) => p.venue === v.id && p.was && !p.out).slice(0, 1));
  return (
    <div className={shop.page}>
      <div><HomeHero /></div>

      <Rail title="Nə axtarırsınız?" size="small">
        {kinds.map((id) => tags.find((t) => t.id === id)!).map((t) => (
          <li key={t.id}><Link className={shop.kind} href={`/${t.kind === "restoran" ? "restoranlar" : "magazalar"}?nov=${t.id}`}><img src={`/icons/${t.id}.webp`} alt="" width={144} height={144} />{t.name}</Link></li>
        ))}
      </Rail>

      <Rail title="Dünya markaları">
        {global.map((v) => <li key={v.id} className={css.brand}><Link href={`/mekan/${v.id}`}><VenueLogo venue={v} />{v.name}</Link><span>{v.time.join("–")} dəq</span></li>)}
      </Rail>
      <VenueRail title="Ən tez çatanlar" venues={fastest} />
      <VenueRail title="Soyuducunu doldurun" href="/magazalar?nov=supermarket" venues={tagged("supermarket", "dukan")} />
      <Rail title="Bu gün endirimdə">{sale.map((p) => <ProductCard key={p.id} product={p} view="tile" showVenue />)}</Rail>
      <section>
        <div className={shop.title}><h2>Bu gün nə bişirək?</h2><Link href="/reseptler" className={recipeCss.read}>Bütün reseptlər →</Link></div>
        <ul className={`${recipeCss.grid} ${recipeCss.homeGrid}`}>
          {[...recipes.filter(r => r.trend), recipes[0]].map(recipe => <RecipeCard key={recipe.slug} recipe={recipe} />)}
        </ul>
      </section>
      <VenueRail title="Burger, toyuq, pizza" href="/restoranlar" venues={pick("mcdonalds papa-johns kfc burger-king dominos subway pizza-hut burgerxana pizza-evi xirt")} />
      <VenueRail title="Yeməkdən başqa hər şey" href="/magazalar" venues={pick("ispace sephora ikea adidas pence gul oyuncaq decathlon loccitane vereq")} />
      <VenueRail title="Kofe və şirniyyat" href="/restoranlar?nov=desert" venues={byRate(tagged("kofe", "desert"))} />
      <VenueRail title="OZİO tərəfdaşları" venues={venues.filter((v) => v.brand === "ozio")} />
      <VenueRail title="OZİO-da yeni" href="/restoranlar?nov=dunya" venues={venues.filter((v) => v.isNew)} />
    </div>
  );
}
