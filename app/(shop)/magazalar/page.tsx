import VenueList from "@/components/shop/VenueList";

export const metadata = { title: "Mağazalar" };

export default async function Page({ searchParams }: PageProps<"/magazalar">) {
  const { nov } = await searchParams;
  const tag = typeof nov === "string" ? nov : "";
  return <VenueList key={tag} kind="magaza" title="Mağazalar" tag={tag} />;
}
