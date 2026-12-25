import Showcase from "@/components/Showcase";
import { CartProvider } from "@/lib/cart";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <CartProvider items={products} storageKey="dadistan-sebet">
      <Showcase />
    </CartProvider>
  );
}
