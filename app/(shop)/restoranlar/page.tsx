import VenueList from "@/components/shop/VenueList";

export const metadata = { title: "Restoranlar" };

export default async function Page({ searchParams }: PageProps<"/restoranlar">) {
  const { nov } = await searchParams;
  const tag = typeof nov === "string" ? nov : "";
  return <VenueList key={tag} kind="restoran" title="Restoranlar" tag={tag} />;
}
