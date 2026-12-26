import Link from "next/link";
import Frame from "@/components/shop/Frame";
import shop from "@/components/shop/Shop.module.css";
import ui from "@/components/shop/ui.module.css";

export default function NotFound() {
  return (
    <Frame>
      <div className={shop.page}>
        <h1>Belə səhifə yoxdur</h1>
        <div className={shop.empty}><p>Ünvan dəyişib və ya səhv yazılıb.</p><Link href="/" className={ui.btn}>Əsas səhifəyə qayıt</Link></div>
      </div>
    </Frame>
  );
}
