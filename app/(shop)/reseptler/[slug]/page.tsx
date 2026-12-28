import Link from "next/link";
import { notFound } from "next/navigation";
import RecipeIngredients from "@/components/shop/RecipeIngredients";
import RecipeCard from "@/components/shop/RecipeCard";
import css from "@/components/shop/Recipes.module.css";
import shop from "@/components/shop/Shop.module.css";
import ui from "@/components/shop/ui.module.css";
import { recipeOf, recipes } from "@/lib/recipes";

export function generateStaticParams() { return recipes.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: PageProps<"/reseptler/[slug]">) {
  const recipe = recipeOf((await params).slug);
  return recipe ? { title: recipe.title, description: recipe.description } : { title: "Resept tapılmadı" };
}
export default async function Page({ params }: PageProps<"/reseptler/[slug]">) {
  const recipe = recipeOf((await params).slug);
  if (!recipe) notFound();
  const related = recipes.filter(r => r.slug !== recipe.slug && (r.category === recipe.category || !!r.trend)).slice(0, 4);
  return (
    <article className={shop.page}>
      <Link className={css.back} href="/reseptler">← Bütün reseptlər</Link>
      <header className={css.detailHero}>
        <div>
          <p className={css.eyebrow}>{recipe.category}{recipe.trend ? ` · ${recipe.trend.year}-ci ilin trendindən` : ""}</p>
          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>
          <div className={css.detailMeta}><span>{recipe.minutes} dəq</span><span>{recipe.servings} porsiya</span><span>{recipe.difficulty}</span></div>
        </div>
        <img src={recipe.image} alt={recipe.title} width={480} height={360} fetchPriority="high" />
      </header>
      <div className={css.detailGrid}>
        <RecipeIngredients ingredients={recipe.ingredients} servings={recipe.servings} />
        <section className={css.method} aria-labelledby="method">
          <h2 id="method">Hazırlanması</h2>
          <ol>{recipe.steps.map((step, n) => <li key={n}>{step}</li>)}</ol>
          {recipe.tip && <p className={css.tip}><strong>İpucu:</strong> {recipe.tip}</p>}
          <p className={css.source}>Evdə hazırlamaq üçün redaksiya reseptidir. Restoranın rəsmi resepti deyil; şəkil təqdimat üçündür.</p>
          {recipe.trend && <p className={css.source}>Trend haqqında: <a href={recipe.trend.url} target="_blank" rel="noreferrer">Mənbəyə bax ({recipe.trend.year})</a></p>}
          <div className={css.related}>
            <Link className={ui.btn} href="/magazalar?nov=supermarket">Marketlərə bax</Link>
            {recipe.venue && <Link className={ui.ghost} href={`/mekan/${recipe.venue}`}>Oxşar restoran menyusu</Link>}
          </div>
        </section>
      </div>
      {related.length > 0 && <section><div className={shop.title}><h2>Başqa nə hazırlayaq?</h2><Link href="/reseptler" className={ui.link}>Hamısına bax</Link></div><ul className={css.grid}>{related.map(r => <RecipeCard key={r.slug} recipe={r} />)}</ul></section>}
    </article>
  );
}
