import Coupons from "@/components/shop/Coupons";
import css from "@/components/shop/Pages.module.css";
import shop from "@/components/shop/Shop.module.css";

export const metadata = { title: "Kuponlar" };

export default function Page() {
  return (
    <div className={shop.page}>
      <h1>Kuponlar</h1>
      <p className={css.lead}>Bir sifarişdə bir kupon keçir. Seçdiyiniz kupon şərti ödənən kimi hesabdan çıxılır.</p>
      <Coupons />
    </div>
  );
}
