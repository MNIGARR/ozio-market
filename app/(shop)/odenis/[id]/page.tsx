import { notFound } from "next/navigation";
import Checkout from "@/components/shop/Checkout";
import { venueOf, venues } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => venues.map(({ id }) => ({ id }));
export const metadata = { title: "Sifarişi rəsmiləşdir" };

export default async function Page({ params }: PageProps<"/odenis/[id]">) {
  const venue = venueOf((await params).id);
  if (!venue) notFound();
  return <Checkout venue={venue} />;
}
