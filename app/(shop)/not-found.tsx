import Link from "next/link";
import shop from "@/components/shop/Shop.module.css";
import ui from "@/components/shop/ui.module.css";

/** Frame artıq shop layout-da var; ikinci başlıq və footer yaratma. */
export default function NotFound() {
  return (
    <div className={shop.page}>
      <h1>Belə səhifə yoxdur</h1>
      <div className={shop.empty}>
        <p>Ünvan dəyişib və ya səhv yazılıb.</p>
        <Link href="/" className={ui.btn}>Əsas səhifəyə qayıt</Link> <Link href="/reseptler" className={ui.ghost}>Reseptlər</Link>
      </div>
    </div>
  );
}
