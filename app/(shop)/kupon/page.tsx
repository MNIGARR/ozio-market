import Coupons from "@/components/shop/Coupons";
import PageHead from "@/components/shop/PageHead";
import shop from "@/components/shop/Shop.module.css";

export const metadata = { title: "Kuponlar" };

export default function Page() {
  return (
    <div className={shop.page} data-tone="kupon">
      <PageHead tone="kupon" title="Kuponlar" text="Bir sifarişdə bir kupon keçir. Seçdiyiniz kupon şərti ödənən kimi hesabdan çıxılır." />
      <Coupons />
    </div>
  );
}
