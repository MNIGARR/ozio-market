import { bestDelivery, bestFor, type Hero } from "./heroes";
import { productOf, venueOf, type Choice, type Kind, type Product, type Venue } from "./catalog";

/** Səbətdəki bir sətir. Eyni məhsul fərqli seçimlə ayrı sətir olur. */
export type Line = { key: string; product: string; choices: string[]; qty: number };

export const MAX_QTY = 99;
const round = (n: number) => Math.round(n * 100) / 100;

export const lineKey = (product: string, choices: string[]) => [product, ...[...choices].sort()].join("+");

export function choicesOf(product: Product, ids: string[]): Choice[] {
  return product.groups.flatMap((g) => g.choices.filter((c) => ids.includes(c.id)));
}

/** Seçilmiş ölçünün öz şəkli varsa, o, yoxsa məhsulun şəkli */
export const imageOf = (product: Product, ids: string[]) => choicesOf(product, ids).find((c) => c.image)?.image ?? product.image;

/** Məcburi qrupda bir seçim olmalıdır, tək seçimli qrupda isə birdən çox ola bilməz. */
export function choicesValid(product: Product, ids: string[]) {
  const known = choicesOf(product, ids).length === ids.length;
  return known && product.groups.every((g) => {
    const n = g.choices.filter((c) => ids.includes(c.id)).length;
    return n <= (g.many ? g.choices.length : 1) && (!g.required || n > 0);
  });
}

export const unitPrice = (product: Product, ids: string[]) => round(choicesOf(product, ids).reduce((n, c) => n + c.price, product.price));

/* Kuponlar ---------------------------------------------------------------- */

export type Coupon = { code: string; name: string; text: string; min: number; kind?: Kind; firstOrder?: boolean; percent?: number; upTo?: number; amount?: number; freeDelivery?: boolean };

/** Nümunə kuponlar: şərtləri real kampaniyalarla əvəz edin. */
export const coupons: Coupon[] = [
  { code: "SALAM20", name: "İlk sifarişə 20%", text: "Yalnız ilk sifarişdə keçir. Endirim ən çox 6 ₼ olur.", min: 15, percent: 20, upTo: 6, firstOrder: true },
  { code: "BAZAR5", name: "Bazarlığa 5 ₼", text: "Mağazalardan 40 ₼ və daha çox alanda məbləğdən çıxılır.", min: 40, amount: 5, kind: "magaza" },
  { code: "YOLPULSUZ", name: "Pulsuz çatdırılma", text: "İstənilən məkandan 25 ₼ və daha çox sifarişdə çatdırılma haqqı alınmır.", min: 25, freeDelivery: true },
];
export const couponOf = (code: string) => coupons.find((c) => c.code === code.trim().toLocaleUpperCase("en"));

/** Kupon keçmirsə, səbəbini qaytarır. */
export function couponProblem(coupon: Coupon, venue: Venue, items: number, ordersBefore: number): string | null {
  if (coupon.firstOrder && ordersBefore > 0) return "Bu kupon yalnız ilk sifarişdə keçir.";
  if (coupon.kind && coupon.kind !== venue.kind) return coupon.kind === "magaza" ? "Bu kupon yalnız mağazalarda keçir." : "Bu kupon yalnız restoranlarda keçir.";
  if (items < coupon.min) return `Kupon üçün daha ${money(round(coupon.min - items))} məhsul lazımdır.`;
  return null;
}

/* Hesab -------------------------------------------------------------------- */

/** gifts: qəhrəman kartlarının endirimi. deliveryBy: çatdırılmanı ucuzlaşdıran qəhrəman. Köhnə sifarişlərdə ikisi də yoxdur. */
export type Totals = { items: number; count: number; discount: number; gifts?: { name: string; sum: number }[]; delivery: number; deliveryBy?: string; total: number; toMin: number; toFree: number };

export function totalsOf(venue: Venue, lines: Line[], coupon?: Coupon, heroes: Hero[] = []): Totals {
  const mine = lines.filter((l) => productOf(l.product)?.venue === venue.id);
  const items = round(mine.reduce((n, l) => n + unitPrice(productOf(l.product)!, l.choices) * l.qty, 0));
  const count = mine.reduce((n, l) => n + l.qty, 0);
  let discount = 0;
  if (coupon?.percent) discount = Math.min((items * coupon.percent) / 100, coupon.upTo ?? Infinity);
  if (coupon?.amount) discount = coupon.amount;
  discount = round(Math.min(discount, items));
  const byHero = new Map<Hero, number>();
  for (const l of mine) {
    const p = productOf(l.product)!;
    const h = bestFor(p, venue, heroes);
    if (h) byHero.set(h, (byHero.get(h) ?? 0) + (unitPrice(p, l.choices) * l.qty * h.percent!) / 100);
  }
  let rest = round(items - discount);
  const gifts = [...byHero].flatMap(([h, n]) => {
    const sum = round(Math.min(n, h.upTo ?? Infinity, rest));
    rest = round(rest - sum);
    return sum > 0 ? [{ name: h.name, sum }] : [];
  });
  const carrier = coupon?.freeDelivery || items >= venue.freeFrom || !mine.length ? undefined : bestDelivery(productOf(mine[0].product)!, venue, heroes);
  const free = coupon?.freeDelivery || items >= venue.freeFrom || carrier?.delivery === 100;
  const delivery = free ? 0 : round(venue.fee * (1 - (carrier?.delivery ?? 0) / 100));
  return { items, count, discount, gifts, delivery, deliveryBy: carrier?.name, total: round(rest + delivery), toMin: round(Math.max(0, venue.min - items)), toFree: free ? 0 : round(venue.freeFrom - items) };
}

/* Vaxt: hər şey Bakı saatı ilə (UTC+4, yay vaxtı yoxdur) -------------------- */

const HOUR = 3600e3;
const baku = (at: number) => new Date(at + 4 * HOUR);
const clock = (min: number) => `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const minutesNow = (at: number) => baku(at).getUTCHours() * 60 + baku(at).getUTCMinutes();

/** İş saatı və gəlmə müddəti olan hər şey: məkan və ya kuryer */
export type Hours = Pick<Venue, "hours" | "time">;

export function isOpen(venue: Hours, at: number) {
  const now = minutesNow(at);
  return now >= venue.hours[0] * 60 && now < venue.hours[1] * 60;
}

export const hoursText = ({ hours: [from, to] }: Hours) => (from === 0 && to === 24 ? "24 saat" : `${clock(from * 60)}–${clock(to * 60)}`);

/** Çatdırılma üçün yarımsaatlıq aralıqlar: bu gün və sabah */
export function slotsOf(venue: Hours, at: number): { day: string; slots: string[] }[] {
  const [open, close] = venue.hours.map((h) => h * 60);
  const between = (from: number) => {
    const out: string[] = [];
    for (let t = Math.ceil(from / 30) * 30; t + 30 <= close; t += 30) out.push(`${clock(t)}–${clock(t + 30)}`);
    return out;
  };
  return [
    { day: "Bu gün", slots: between(Math.max(minutesNow(at), open) + venue.time[1]) },
    { day: "Sabah", slots: between(open + venue.time[1]) },
  ].filter((d) => d.slots.length);
}

const months = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"];
export function dateText(at: number) {
  const d = baku(at);
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]}, ${clock(minutesNow(at))}`;
}

/* Sifariş ------------------------------------------------------------------ */

export type Address = { id: string; street: string; flat: string; entrance: string; note: string };
export const addressText = (a: Address) => [a.street, a.flat && `mənzil ${a.flat}`, a.entrance && `giriş ${a.entrance}`].filter(Boolean).join(", ");

export const steps = ["qebul", "hazirlanir", "yolda", "catdirildi"] as const;
export type Status = (typeof steps)[number] | "legv";
export const statusText = (status: Status, kind: Kind | "kuryer") =>
  ({ qebul: "Qəbul edildi", hazirlanir: { restoran: "Hazırlanır", magaza: "Yığılır", kuryer: "Kuryer götürməyə gəlir" }[kind], yolda: kind === "kuryer" ? "Götürüldü, yoldadır" : "Kuryer yoldadır", catdirildi: "Çatdırıldı", legv: "Ləğv edildi" })[status];

/** Müştəri hələ gözləyir */
export const waiting = (status: Status) => status !== "catdirildi" && status !== "legv";

export type OrderLine = Line & { name: string; detail: string; sum: number };
export type Order = {
  no: string;
  at: number;
  venue: string;
  lines: OrderLine[];
  totals: Totals;
  coupon: string;
  address: string;
  courierNote: string;
  name: string;
  phone: string;
  when: string;
  pay: string;
  missing: string;
  note: string;
  status: Status;
};

export const toOrderLines = (lines: Line[]): OrderLine[] =>
  lines.map((l) => {
    const p = productOf(l.product)!;
    return { ...l, name: p.name, detail: choicesOf(p, l.choices).map((c) => c.name).join(", "), sum: round(unitPrice(p, l.choices) * l.qty) };
  });

/** Mağazaya və ya WhatsApp-a göndəriləcək mətn */
export const orderText = (o: Order) =>
  [
    `OZİO sifarişi ${o.no}: ${venueOf(o.venue)?.name}`,
    ...o.lines.map((l) => `- ${l.qty} × ${l.name}${l.detail && ` (${l.detail})`}: ${money(l.sum)}`),
    `Cəmi: ${money(o.totals.total)} (${o.pay.toLocaleLowerCase("az")})`,
    `Vaxt: ${o.when}`,
    `Ünvan: ${o.address}${o.courierNote && `. ${o.courierNote}`}`,
    `Əlaqə: ${o.name}, ${o.phone}`,
    `Məhsul olmasa: ${o.missing.toLocaleLowerCase("az")}`,
    o.note && `Qeyd: ${o.note}`,
  ].filter(Boolean).join("\n");

/* Mətn --------------------------------------------------------------------- */

export const money = (n: number) => `${n.toFixed(2).replace(/\.00$/, "").replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")} ₼`;

export const rateText = (v: Venue) => v.rate.toFixed(1).replace(".", ",");

/** "050 123 45 67", "+994501234567" → "+994 50 123 45 67". Yanlışdırsa null. */
export function phoneOf(value: string): string | null {
  const m = value.replace(/\D/g, "").match(/^(?:994|0)?([1-9]\d)(\d{3})(\d{2})(\d{2})$/);
  return m && `+994 ${m.slice(1).join(" ")}`;
}

export function emailOf(value: string): string | null {
  const mail = value.trim().toLowerCase();
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/.test(mail) ? mail : null;
}

/** "Şokolad" sözü "sokolad" yazanda da tapılsın */
export const fold = (s: string) =>
  s.toLocaleLowerCase("az").replace(/[əıöüğşç]/g, (c) => ({ ə: "e", ı: "i", ö: "o", ü: "u", ğ: "g", ş: "s", ç: "c" })[c]!);
