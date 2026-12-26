import Courier from "@/components/shop/Courier";

export const metadata = { title: "Kuryer çağır", description: "Sənəd, bağlama və ya yük: kuryer bir ünvandan götürüb o birinə çatdırır." };

export default async function Page({ searchParams }: PageProps<"/kuryer">) {
  const { tekrar } = await searchParams;
  const repeat = typeof tekrar === "string" ? tekrar : "";
  return <Courier key={repeat} repeat={repeat} />;
}
