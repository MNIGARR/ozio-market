import { notFound } from "next/navigation";
import VenueMenu from "@/components/shop/VenueMenu";
import { venueOf, venues } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => venues.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/mekan/[id]">) {
  const venue = venueOf((await params).id);
  return venue ? { title: venue.name, description: `${venue.text}. Çatdırılma ${venue.time.join("–")} dəqiqə.` } : {};
}

export default async function Page({ params }: PageProps<"/mekan/[id]">) {
  const venue = venueOf((await params).id);
  if (!venue) notFound();
  return <VenueMenu venue={venue} />;
}
