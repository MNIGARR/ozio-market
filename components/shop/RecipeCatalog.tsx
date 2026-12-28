"use client";

import Link from "next/link";
import { useState } from "react";
import { fold } from "@/lib/order";
import { recipes, weeklyRecipe } from "@/lib/recipes";
import { useNow } from "@/lib/store";
import RecipeCard from "./RecipeCard";
import css from "./Recipes.module.css";

const categories = ["Hamısı", "Trend", "Milli", "Əsas yemək", "Desert", "İçki", "Salat"];
export default function RecipeCatalog() {
  const [active, setActive] = useState("Hamısı");
  const [query, setQuery] = useState("");
  const featured = weeklyRecipe(useNow());
  const words = fold(query.trim());
  const found = recipes.filter(r =>
    (active === "Hamısı" || (active === "Trend" ? !!r.trend : r.category === active)) &&
    (!words || fold([r.title, r.description, ...r.ingredients.map(i => i.name)].join(" ")).includes(words))
  );
  return (
    <>
      <div><section className={css.feature}>
        <div>
          <p className={css.eyebrow}>Həftənin resepti · Trend arxivindən</p>
          <h2>{featured.title}</h2>
          <p>{featured.description}</p>
          <div className={css.featureMeta}>{featured.minutes} dəq · {featured.servings} porsiya · {featured.difficulty}</div>
          <Link href={`/reseptler/${featured.slug}`} className={css.featureLink}>Hazırlanmasına bax →</Link>
        </div>
        <img src={featured.image} alt={featured.title} width={480} height={360} />
      </section></div>
      <section className={css.collection} aria-labelledby="recipe-list">
        <div className={css.heading}>
          <h2 id="recipe-list">Bütün reseptlər</h2>
          <input type="search" aria-label="Resept axtar" placeholder="Yemək və ya inqrediyent axtar" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <div className={css.filters} role="group" aria-label="Resept kateqoriyaları">
          {categories.map(c => <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)}>{c}</button>)}
        </div>
        <p className={css.result} role="status">{found.length} resept</p>
        {found.length ? <ul className={css.grid}>{found.map(recipe => <RecipeCard key={recipe.slug} recipe={recipe} />)}</ul> : <div className={css.empty}><p>Bu seçimə uyğun resept tapılmadı.</p><button onClick={() => { setQuery(""); setActive("Hamısı"); }}>Filtrləri sıfırla</button></div>}
      </section>
    </>
  );
}
