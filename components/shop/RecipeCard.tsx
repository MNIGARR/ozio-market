import Link from "next/link";
import type { Recipe } from "@/lib/recipes";
import css from "./Recipes.module.css";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <li className={css.card}>
      <Link href={`/reseptler/${recipe.slug}`} className={css.cardLink}>
        <div className={css.cardImage}>
          <img src={recipe.image} alt="" width={480} height={360} loading="lazy" />
          {recipe.trend && <span className={css.tag}>Trend · {recipe.trend.year}</span>}
        </div>
        <div className={css.cardBody}>
          <div className={css.meta}>{recipe.minutes} dəq <span>·</span> {recipe.difficulty} <span>·</span> {recipe.category}</div>
          <h3>{recipe.title}</h3>
          <p>{recipe.description}</p>
          <span className={css.read}>Reseptə bax <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </li>
  );
}
