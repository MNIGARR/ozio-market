import { menus } from "./menus";

/**
 * TƏQDİMAT NÜMUNƏSİ. Markaların adı və loqosu realdır, amma menyu, qiymət, reytinq və çatdırılma şərtləri uydurmadır.
 * Real məlumat gələndə yalnız bu fayl və menus.ts dəyişir: səhifələr, səbət və sifariş buradan oxuyur.
 */
export type Kind = "restoran" | "magaza";
/** image: seçiləndə məhsulun şəklini əvəz edir (başqa ölçü, başqa say) */
export type Choice = { id: string; name: string; price: number; image?: string };
/** many: bir neçə seçim olar. required: seçmədən səbətə atmaq olmur. */
export type Group = { id: string; name: string; many?: boolean; required?: boolean; choices: Choice[] };
export type Product = { id: string; venue: string; section: string; name: string; unit: string; price: number; was?: number; text: string; image: string; out?: boolean; groups: Group[] };
export type Venue = {
  id: string;
  name: string;
  kind: Kind;
  tags: string[];
  text: string;
  /** Loqo: public/brands/{id}.webp. Olmayanda rəngli fonda baş hərf görünür. */
  logo?: boolean;
  color: string;
  /** global: beynəlxalq marka. ozio: ozio.az-dakı tərəfdaş */
  brand?: "global" | "ozio";
  /** Üz şəkli markanın öz banneridir: loqo şəklin içindədir, kartda ikinci dəfə göstərilmir */
  banner?: boolean;
  /** Məhsul şəkilləri markanın özünündür: public/foods/{id}/ */
  photos?: boolean;
  isNew?: boolean;
  rate: number;
  /** Çatdırılma müddəti, dəqiqə: ən az, ən çox */
  time: [number, number];
  /** Çatdırılma haqqı, minimum sifariş, pulsuz çatdırılma həddi (manat) */
  fee: number;
  min: number;
  freeFrom: number;
  /** İş saatları, Bakı vaxtı. [0, 24] = 24 saat */
  hours: [number, number];
};

const photo = (key: string) => `/foods/${key}.webp`;
/** Məkanın üz şəkli: kart üçün kiçik, səhifə üçün enli */
export const cover = (v: Venue, big = false) => `/covers/${v.id}${big ? "" : "-s"}.webp`;

export const tags: { id: string; name: string; kind: Kind; image: string }[] = [
  { id: "burger", name: "Burger", kind: "restoran", image: photo("mcdonalds/bigmac") },
  { id: "pizza", name: "Pizza", kind: "restoran", image: photo("pepperoni") },
  { id: "toyuq", name: "Toyuq", kind: "restoran", image: photo("toyuq-file") },
  { id: "doner", name: "Dönər və kabab", kind: "restoran", image: photo("lule2") },
  { id: "milli", name: "Milli mətbəx", kind: "restoran", image: photo("plov") },
  { id: "kofe", name: "Kofe", kind: "restoran", image: photo("kapucino") },
  { id: "desert", name: "Desert", kind: "restoran", image: photo("donat") },
  { id: "susi", name: "Suşi", kind: "restoran", image: photo("sushi-set") },
  { id: "dunya", name: "Dünya mətbəxi", kind: "restoran", image: photo("tako") },
  { id: "saglam", name: "Sağlam", kind: "restoran", image: photo("yunan") },
  { id: "supermarket", name: "Supermarket", kind: "magaza", image: photo("supermarket") },
  { id: "aptek", name: "Aptek", kind: "magaza", image: photo("maska") },
  { id: "kosmetika", name: "Kosmetika", kind: "magaza", image: photo("kosmetika") },
  { id: "elektronika", name: "Elektronika", kind: "magaza", image: photo("qulaqliq") },
  { id: "ev", name: "Ev və mebel", kind: "magaza", image: photo("lampa-masa") },
  { id: "idman", name: "İdman", kind: "magaza", image: photo("basketbol") },
  { id: "usaq", name: "Oyuncaq", kind: "magaza", image: photo("ayi") },
  { id: "heyvan", name: "Ev heyvanları", kind: "magaza", image: photo("it-biskvit") },
  { id: "kitab", name: "Kitab və dəftərxana", kind: "magaza", image: photo("rengli-mum") },
  { id: "gul", name: "Gül", kind: "magaza", image: photo("qizilgul2") },
  { id: "dukan", name: "Ərzaq dükanları", kind: "magaza", image: photo("mozzarella") },
];

type Row = [id: string, name: string, tags: string, text: string, color: string, rate: number, time: [number, number], fee: number, min: number, freeFrom: number, hours: [number, number], more?: Partial<Venue>];
const G = { logo: true, brand: "global" } as const;
const O = { logo: true, brand: "ozio" } as const;

const restaurants: Row[] = [
  ["mcdonalds", "McDonald's", "burger", "Burger, kombo menyu, Happy Meal, McCafé", "#da0007", 4.6, [20, 30], 1.5, 6, 25, [0, 24], { ...G, photos: true }],
  ["kfc", "KFC", "toyuq burger", "Vedrə, qanad, strips", "#e4002b", 4.5, [20, 30], 1.5, 7, 25, [9, 24], G],
  ["burger-king", "Burger King", "burger", "Whopper və qril burgerlər", "#d62300", 4.4, [25, 35], 1.9, 7, 30, [10, 24], G],
  ["papa-johns", "Papa Johns", "pizza", "Pizza, kombo, Papadias, sendviç", "#005d21", 4.6, [30, 40], 2, 12, 35, [10, 24], { ...G, photos: true }],
  ["dominos", "Domino's", "pizza", "Pizza, qanad, brauni", "#006491", 4.4, [25, 35], 2, 12, 35, [10, 24], G],
  ["pizza-hut", "Pizza Hut", "pizza", "Dərin formada pizza, lazanya", "#ee3124", 4.3, [30, 45], 2, 12, 35, [11, 24], G],
  ["starbucks", "Starbucks", "kofe desert", "Kofe, Frappuccino, şirniyyat", "#00704a", 4.7, [15, 25], 1.5, 6, 25, [7, 24], G],
  ["costa", "Costa Coffee", "kofe", "Flat white, tost, maffin", "#6d1f37", 4.5, [15, 25], 1.5, 6, 25, [8, 24], G],
  ["subway", "Subway", "saglam burger", "Sendviçi özünüz yığın", "#008c15", 4.3, [20, 30], 1.5, 7, 25, [9, 24], G],
  ["cinnabon", "Cinnabon", "desert kofe", "Darçınlı rulet və kofe", "#1c2e4a", 4.8, [20, 30], 1.9, 6, 25, [9, 24], G],
  ["dunkin", "Dunkin'", "desert kofe", "Donat, beygl, kofe", "#ff671f", 4.5, [20, 30], 1.9, 6, 25, [8, 24], G],
  ["baskin", "Baskin-Robbins", "desert", "Dondurma, sorbet, dondurma tortu", "#e0218a", 4.7, [20, 30], 1.9, 6, 25, [10, 24], G],
  ["saurma-n1", "Şaurma №1", "doner", "Şaurma, falafel, fri", "#f39200", 4.7, [15, 25], 1, 5, 20, [0, 24], O],
  ["samfi", "Şam-Fi", "doner dunya", "İskəndər, lahmacun, künəfə", "#1f7fc4", 4.6, [25, 35], 1.5, 8, 30, [10, 24], O],
  ["coffeein", "Coffeein", "kofe", "Kofe, smuzi, səhər yeməyi", "#12a08a", 4.6, [15, 25], 1.5, 6, 25, [8, 24], O],
  ["corekci", "Çörəkçi", "desert milli", "Çörək, simit, börək", "#b3262b", 4.8, [15, 25], 1, 4, 20, [7, 23], O],
  ["azcake", "Azcake", "desert", "Tort, medovik, Napoleon", "#b98d4f", 4.7, [30, 45], 2.5, 10, 40, [9, 23], O],
  ["pizza-evi", "Pizza evi", "pizza", "Pizza, lazanya, salat", "#b9151b", 4.5, [30, 40], 2.5, 10, 35, [10, 24]],
  ["burgerxana", "Burgerxana", "burger", "Burger, sendviç, fri", "#8a4b08", 4.4, [25, 35], 2, 8, 30, [11, 24]],
  ["xirt", "Xırt toyuq", "toyuq burger", "Qanad, naggets, qril toyuq", "#c4500a", 4.3, [20, 30], 2, 8, 30, [11, 23]],
  ["ocaq", "Ocaq", "milli doner", "Plov, dolma, kabab, qutab", "#7a2417", 4.9, [40, 55], 3, 15, 50, [11, 24]],
  ["doner", "Dönər nöqtəsi", "doner", "Dürüm, Adana, falafel", "#a33b12", 4.4, [20, 30], 1.5, 6, 25, [0, 24]],
  ["susi", "Suşi bar", "susi dunya", "Roll, saşimi, ramen", "#1d3b4f", 4.7, [40, 50], 3, 20, 60, [12, 23]],
  ["kakao", "Kakao kafe", "kofe desert", "Kofe, səhər yeməyi, desert", "#4d2b1c", 4.6, [20, 30], 2, 7, 25, [8, 22]],
  ["tiflis", "Tiflis həyəti", "dunya", "Xaçapuri, xinkali, xarço", "#8c1c2b", 4.8, [35, 50], 2.5, 12, 40, [10, 24], { isNew: true }],
  ["toskana", "Toskana", "dunya pizza", "Pasta, rizotto, panna kotta", "#2f6b3a", 4.7, [35, 45], 2.5, 15, 45, [11, 24], { isNew: true }],
  ["bombey", "Bombey", "dunya", "Biryani, tikka, naan", "#b5530f", 4.5, [40, 50], 2.5, 12, 40, [11, 24], { isNew: true }],
  ["meksika", "Meksika küçəsi", "dunya", "Tako, burrito, naços", "#a8322d", 4.4, [30, 40], 2, 10, 35, [11, 24], { isNew: true }],
  ["yasil", "Yaşıl kasa", "saglam", "Poke, salat, qranola, smuzi", "#37702b", 4.7, [20, 30], 2, 9, 30, [8, 24]],
];

const shops: Row[] = [
  ["market", "Ozio Market", "supermarket", "Gündəlik ərzaq və ev üçün mallar", "#cc1053", 4.8, [30, 45], 2.5, 15, 50, [8, 24], O],
  ["grandmart", "Grandmart", "supermarket", "Supermarket", "#e85a1c", 4.7, [30, 40], 2, 15, 45, [0, 24], { ...O, banner: true }],
  ["bolmart", "Bolmart", "supermarket", "Supermarket", "#c22026", 4.5, [30, 45], 2, 15, 45, [8, 24], { ...O, banner: true }],
  ["megastore", "Megastore", "supermarket", "Hipermarket", "#e03127", 4.6, [45, 60], 3, 25, 70, [8, 24], O],
  ["sefa", "Şəfa aptek", "aptek", "Gigiyena və ilk yardım", "#177a5b", 4.7, [20, 30], 1.5, 5, 30, [0, 24]],
  ["watsons", "Watsons", "kosmetika aptek", "Bədən, üz və ağız baxımı", "#00a19b", 4.6, [25, 40], 2, 10, 40, [9, 24], G],
  ["sephora", "Sephora", "kosmetika", "Makiyaj və ətir", "#111111", 4.7, [35, 50], 3, 20, 80, [10, 24], G],
  ["loccitane", "L'Occitane", "kosmetika", "Provans yağları və kremləri", "#1c2f6b", 4.8, [35, 50], 3, 20, 80, [10, 24], G],
  ["samsung", "Samsung", "elektronika", "Telefon, saat, planşet", "#1428a0", 4.8, [40, 60], 4, 30, 200, [10, 24], G],
  ["xiaomi", "Xiaomi", "elektronika", "Telefon, qolbaq, skuter", "#ff6900", 4.6, [40, 60], 4, 30, 200, [10, 24], G],
  ["texno", "Texno nöqtə", "elektronika", "Qulaqlıq, siçan, kabel, batareya", "#2b3a55", 4.4, [25, 40], 2.5, 10, 60, [9, 24]],
  ["ikea", "IKEA", "ev", "Mebel, mətbəx, işıq", "#0058a3", 4.7, [60, 90], 6, 30, 200, [10, 23], G],
  ["decathlon", "Decathlon", "idman", "Velosiped, fitnes, top, düşərgə", "#3643ba", 4.7, [45, 60], 4, 20, 120, [10, 24], G],
  ["adidas", "Adidas", "idman", "Krossovka və top", "#111111", 4.6, [40, 60], 3, 20, 120, [10, 24], G],
  ["oyuncaq", "Oyuncaq evi", "usaq", "Pazl, qatar, yumşaq oyuncaq", "#8a3fa0", 4.7, [30, 45], 2.5, 10, 60, [9, 23]],
  ["pence", "Pəncə", "heyvan", "İt, pişik, quş və balıq üçün", "#3d6e8f", 4.8, [25, 40], 2, 8, 40, [9, 24]],
  ["vereq", "Vərəq", "kitab", "Kitab, dəftər, qələm", "#6b4a2b", 4.6, [30, 45], 2, 8, 40, [9, 22]],
  ["gul", "Gül köşkü", "gul", "Buket və dibçək gülləri", "#a31246", 4.8, [35, 50], 4, 20, 80, [9, 24]],
  ["goyerti", "Göyərti bazarı", "dukan", "Tərəvəz, meyvə, göyərti", "#37702b", 4.6, [25, 35], 2, 10, 35, [8, 22]],
  ["pendir", "Pendir dükanı", "dukan", "Pendir, kərə yağı, bal", "#a06a00", 4.8, [30, 40], 2.5, 12, 45, [9, 24]],
  ["sirniyyat", "Şirniyyat qutusu", "dukan", "Tort, ekler, şokolad", "#b0466f", 4.7, [25, 35], 2, 8, 30, [9, 24]],
];

const make = (kind: Kind) => ([id, name, tagList, text, color, rate, time, fee, min, freeFrom, hours, more]: Row): Venue => ({ id, name, kind, tags: tagList.split(" "), text, color, rate, time, fee, min, freeFrom, hours, ...more });
export const venues: Venue[] = [...restaurants.map(make("restoran")), ...shops.map(make("magaza"))];

export const catalog: Product[] = venues.flatMap((v) =>
  Object.entries(menus[v.id]).flatMap(([section, rows]) =>
    rows.map(([key, name, unit, price, text, more]) => ({ id: `${v.id}.${key}`, venue: v.id, section, name, unit, price, text, image: photo(v.photos ? `${v.id}/${key}` : key), groups: [], ...more })),
  ),
);

const byId = new Map(catalog.map((p) => [p.id, p]));
export const productOf = (id: string) => byId.get(id);
export const venueOf = (id: string) => venues.find((v) => v.id === id);
export const menuOf = (venue: string) => catalog.filter((p) => p.venue === venue);
export const sectionsOf = (venue: string) => Object.keys(menus[venue]);
