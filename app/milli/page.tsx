import Hero from "@/components/Hero";
import Table from "@/components/Table";
import { CartProvider } from "@/lib/cart";
import { catalog, dishes } from "@/lib/dishes";
import { contact } from "@/lib/site";
import type { CSSProperties } from "react";

export const metadata = { title: "Dadistan: milli süfrə" };

export default function Milli() {
  const details = [contact.phone, contact.address, contact.hours].filter(Boolean);
  return (
    <CartProvider items={catalog} storageKey="dadistan-sufre">
      <main>
        <Hero />
        <Table />
        <section className="motto">
          <h2>Hər saatın öz dadı var</h2>
          <div className="arc" aria-hidden="true">
            {dishes.map((d, i) => (
              <img key={d.id} src={`/dishes/${d.id}.webp`} alt="" loading="lazy" style={{ "--at": `${(i - 2) * 25}deg` } as CSSProperties} />
            ))}
          </div>
        </section>
      </main>
      <footer className="foot">
        <p className="brand">Dadistan</p>
        <nav aria-label="Alt menyu">
          <a href="#gun">Yeməklər</a>
          <a href="#sufre">Süfrə</a>
          <a href="#destler">Dəstlər</a>
        </nav>
        {details.length > 0 && <address>{details.map((line) => <span key={line}>{line}</span>)}</address>}
      </footer>
    </CartProvider>
  );
}
