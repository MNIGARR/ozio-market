import RecipeCatalog from "@/components/shop/RecipeCatalog";
import css from "@/components/shop/Recipes.module.css";
import shop from "@/components/shop/Shop.module.css";

export const metadata = { title: "Reseptlər", description: "OZİO-dan milli, dünya mətbəxi və trend olmuş dadların ev reseptləri." };

export default function Page() {
  return (
    <div className={shop.page}>
      <header className={css.intro}>
        <h1>OZİO reseptləri</h1>
        <p>Sevdiyin yeməyi evdə hazırla: ölçülər, addım-addım hazırlanma qaydası və alış-veriş üçün inqrediyentlər.</p>
      </header>
      <RecipeCatalog />
    </div>
  );
}
