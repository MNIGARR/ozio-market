import Link from "next/link";
import RecipeCard from "@/components/shop/RecipeCard";
import recipeCss from "@/components/shop/Recipes.module.css";
import { recipes } from "@/lib/recipes";
import ProductCard from "@/components/shop/ProductCard";
import VenueCard from "@/components/shop/VenueCard";
import shop from "@/components/shop/Shop.module.css";
import ui from "@/components/shop/ui.module.css";
import { catalog, tags, venues } from "@/lib/catalog";
import { fold } from "@/lib/order";

const split = (text: string) => fold(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** Bir dəfəyə göstərilən məhsul sayı */
const LIMIT = 60;

export const metadata = { title: "Axtarış" };

export default async function Page({ searchParams }: PageProps<"/axtar">) {
  const { q } = await searchParams;
  const query = (typeof q === "string" ? q : "").trim().slice(0, 60);
  const words = split(query);
  // Söz əvvəlindən uyğunlaşır: "kola" yazanda "şokolad" çıxmasın. Adında olan əvvəl, təsvirində olan sonra gəlir.
  // Bitişik yazılış da keçir: "mcdonalds", "samfi".
  const has = (text: string) => { const parts = split(text); return words.length > 0 && (words.every((w) => parts.some((p) => p.startsWith(w))) || parts.join("").startsWith(words.join(""))); };
  const search = <T,>(list: T[], main: (x: T) => string, rest: (x: T) => string) => {
    const first = list.filter((x) => has(main(x)));
    return [...first, ...list.filter((x) => !first.includes(x) && has(`${main(x)} ${rest(x)}`))];
  };
  const tagNames = (ids: string[]) => tags.filter((t) => ids.includes(t.id)).map((t) => t.name).join(" ");
  const places = search(venues, (v) => v.name, (v) => `${v.text} ${tagNames(v.tags)}`);
  const items = search(catalog, (p) => p.name, (p) => `${p.section} ${p.text}`);

  const matchingRecipes = search(recipes, (r) => r.title, (r) => `${r.category} ${r.description} ${r.ingredients.map(i => i.name).join(" ")}`);

  return (
    <div className={shop.page}>
      <h1>{query ? `“${query}”` : "Axtarış"}</h1>
      {places.length > 0 && <section><div className={shop.title}><h2>Məkanlar</h2></div><ul className={shop.venues}>{places.map((v) => <VenueCard key={v.id} venue={v} />)}</ul></section>}
      {items.length > 0 && <section><div className={shop.title}><h2>Məhsullar</h2></div><ul className={shop.tiles}>{items.slice(0, LIMIT).map((p) => <ProductCard key={p.id} product={p} view="tile" showVenue />)}</ul>{items.length > LIMIT && <p className={shop.more}>{items.length} məhsuldan ilk {LIMIT}-ı göstərilir. Axtarışı dəqiqləşdirin.</p>}</section>}
      {matchingRecipes.length > 0 && <section><div className={shop.title}><h2>Reseptlər</h2></div><ul className={recipeCss.grid}>{matchingRecipes.map(recipe => <RecipeCard key={recipe.slug} recipe={recipe} />)}</ul></section>}
      {!places.length && !items.length && !matchingRecipes.length && (
        <div className={shop.empty}>
          <p>{query ? "Heç nə tapılmadı. Daha qısa söz yoxlayın, məsələn “pizza” və ya “süd”." : "Yuxarıdakı xanaya məkan, məhsul və ya resept adı yazın."}</p>
          <Link href="/restoranlar" className={ui.btn}>Restoranlar</Link> <Link href="/magazalar" className={ui.ghost}>Mağazalar</Link>
        </div>
      )}
    </div>
  );
}
