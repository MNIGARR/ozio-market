"use client";

import Link from "next/link";
import { useState } from "react";
import { productOf } from "@/lib/catalog";
import type { Ingredient } from "@/lib/recipes";
import { useDialogs } from "./Frame";
import css from "./Recipes.module.css";

const amount = new Intl.NumberFormat("az-AZ", { maximumFractionDigits: 2 });
export default function RecipeIngredients({ ingredients, servings }: { ingredients: Ingredient[]; servings: number }) {
  const [checked, setChecked] = useState<number[]>([]);
  const { openProduct } = useDialogs();
  return (
    <section className={css.ingredients} aria-labelledby="ingredients">
      <div className={css.ingredientHead}><h2 id="ingredients">İnqrediyentlər</h2><span>{servings} porsiya</span></div>
      <p className={css.result} role="status">{checked.length} / {ingredients.length} hazırdır</p>
      <progress value={checked.length} max={ingredients.length} aria-label="Hazır inqrediyentlər" />
      <ul>
        {ingredients.map((ingredient, index) => {
          const product = ingredient.product ? productOf(ingredient.product) : undefined;
          return (
            <li key={index} data-checked={checked.includes(index) || undefined}>
              <label><input type="checkbox" checked={checked.includes(index)} onChange={e => setChecked(old => e.target.checked ? [...old, index] : old.filter(n => n !== index))} />
                <span>{ingredient.name}<small>{ingredient.amount === null ? ingredient.unit : `${amount.format(ingredient.amount)} ${ingredient.unit}`}</small></span>
              </label>
              {product && !product.out ?
                <button type="button" className={css.ingredientAction} onClick={() => openProduct(product.id)} aria-label={`${ingredient.name}: məhsula bax`}>Məhsula bax</button> :
                product?.out ? <span className={css.unavailable}>Bitib</span> :
                <Link className={css.ingredientAction} href={`/axtar?q=${encodeURIComponent(ingredient.name)}`} aria-label={`${ingredient.name}: marketdə axtar`}>Axtar</Link>}
            </li>
          );
        })}
      </ul>
      {checked.length > 0 && <button className={css.reset} onClick={() => setChecked([])}>Siyahını sıfırla</button>}
      <p className={css.note}>Alış-veriş zamanı qablaşdırmanın ölçüsünü və məhsulun mövcudluğunu yoxla.</p>
    </section>
  );
}
