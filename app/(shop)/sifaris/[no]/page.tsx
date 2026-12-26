import OrderView from "@/components/shop/OrderView";

export const metadata = { title: "Sifariş" };

export default async function Page({ params }: PageProps<"/sifaris/[no]">) {
  return <OrderView no={decodeURIComponent((await params).no)} />;
}
