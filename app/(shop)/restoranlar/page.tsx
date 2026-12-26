import Showcase from "@/components/Showcase";
import VenueList from "@/components/shop/VenueList";

export const metadata = { title: "Restoranlar" };

export default async function Page({ searchParams }: PageProps<"/restoranlar">) {
  const { nov } = await searchParams;
  const tag = typeof nov === "string" ? nov : "";
  // Kateqoriya seçib gələn birbaşa siyahını görsün
  return (
    <>
      {!tag && <Showcase />}
      <VenueList key={tag} kind="restoran" title="Restoranlar" tag={tag} />
    </>
  );
}
