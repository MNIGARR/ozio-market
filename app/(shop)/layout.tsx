import type { Metadata } from "next";
import Frame from "@/components/shop/Frame";
import Intro from "@/components/shop/Intro";

export const metadata: Metadata = { title: { default: "OZİO: onlayn market", template: "%s | OZİO" } };

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <><Intro /><Frame>{children}</Frame></>;
}
