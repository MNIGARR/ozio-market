import type { Metadata } from "next";
import Frame from "@/components/shop/Frame";

export const metadata: Metadata = { title: { default: "OZİO: onlayn market", template: "%s | OZİO" } };

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <Frame>{children}</Frame>;
}
