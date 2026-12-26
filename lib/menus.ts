import type { Group } from "./catalog";

/** more: köhnə qiymət (was), bitib (out), seçimlər (groups) */
export type Row = [key: string, name: string, unit: string, price: number, text: string, more?: { was?: number; out?: boolean; groups?: Group[] }];
type Menu = Record<string, Row[]>;

/* Seçimlər ----------------------------------------------------------------- */

const group = (id: string, name: string, kind: "biri" | "coxu" | "isteye", choices: [string, number][]): Group => ({
  id, name, many: kind === "coxu", required: kind === "biri",
  choices: choices.map(([label, price], i) => ({ id: `${id}${i + 1}`, name: label, price })),
});

const pizzaSize = group("olcu", "Ölçü", "biri", [["25 sm", 0], ["30 sm", 4], ["35 sm", 7]]);
const pizzaExtra = group("elave", "Əlavələr", "coxu", [["Mozzarella", 2], ["Göbələk", 1.5], ["Qara zeytun", 1], ["Acı bibər", 0.5]]);
const burgerSet = group("menyu", "Necə olsun?", "biri", [["Tək", 0], ["Fri və limonadla", 5]]);
const burgerExtra = group("elave", "Əlavələr", "coxu", [["Əlavə çedar", 1], ["Əlavə kotlet", 4], ["Turşu xiyar", 0.5], ["Soğansız", 0]]);
const sauce = group("sous", "Sous", "biri", [["Ketçup", 0], ["Mayonez", 0], ["Sarımsaqlı", 0], ["Acı", 0]]);
const wings = group("say", "Neçə ədəd?", "biri", [["6 ədəd", 0], ["12 ədəd", 7], ["18 ədəd", 13]]);
const kabab = group("yan", "Yanında", "coxu", [["Lavaş", 0.5], ["Közdə tərəvəz", 3], ["Soğan və sumaq", 0]]);
const heat = group("aci", "Acılıq", "biri", [["Acısız", 0], ["Az acı", 0], ["Acı", 0]]);
const cup = group("hecm", "Həcm", "biri", [["250 ml", 0], ["350 ml", 1]]);
const milk = group("sud", "Süd", "biri", [["Adi süd", 0], ["Yulaf südü", 1.5], ["Laktozasız", 1]]);
const stems = group("say", "Neçə ədəd?", "biri", [["7 ədəd", 0], ["15 ədəd", 20], ["25 ədəd", 42]]);
const card = group("kart", "Əlavə", "coxu", [["Təbrik kartı", 2], ["Bağlama kağızı", 3]]);
const subSize = group("olcu", "Ölçü", "biri", [["15 sm", 0], ["30 sm", 5]]);
const subBread = group("corek", "Çörək", "biri", [["Ağ", 0], ["Taxıllı", 0], ["Pendirli", 0.5]]);
const donuts = group("say", "Neçə ədəd?", "biri", [["1 ədəd", 0], ["6 ədəd", 12], ["12 ədəd", 23]]);
const scoops = group("say", "Neçə kürə?", "biri", [["1 kürə", 0], ["2 kürə", 3], ["3 kürə", 5.5]]);
const shoe = group("olcu", "Ölçü", "biri", [["38", 0], ["39", 0], ["40", 0], ["41", 0], ["42", 0], ["43", 0], ["44", 0]]);
const tone = group("ton", "Ton", "biri", [["Açıq", 0], ["Orta", 0], ["Tünd", 0]]);

/* Öz şəkilləri olan markalar: hər ölçünün şəkli public/foods/{marka}/{açar}-{sıra}.webp, birinci ölçü məhsulun öz şəklidir. */
const sizeOf = (venue: string) => (key: string, name: string, choices: [string, number][]): Group => {
  const g = group("olcu", name, "biri", choices);
  return { ...g, choices: g.choices.map((c, i) => (i ? { ...c, image: `/foods/${venue}/${key}-${i + 1}.webp` } : c)) };
};
const pjSize = sizeOf("papa-johns");

const mcSize = sizeOf("mcdonalds");
const isSize = sizeOf("ispace");
const isColor = (key: string, ...names: string[]) => isSize(key, "Rəng", names.map((n) => [n, 0]));
const mcCups: [string, number][] = [["0,25 l", 0], ["0,4 l", 0.6], ["0,5 l", 1], ["0,75 l", 1.7]];
const mcShake: [string, number][] = [["250 ml", 0], ["400 ml", 1.2], ["500 ml", 1.9]];
const mcCoffee: [string, number][] = [["0,2 l", 0], ["0,3 l", 0.7], ["0,4 l", 1.3]];
// Kombonun şəklində hansı içki varsa, o da hazır seçilir.
const mcCola = group("icki", "İçki", "biri", [["Coca-Cola Şəkərsiz", 0], ["Coca-Cola", 0], ["Sprite", 0], ["Fanta", 0], ["Fuse Tea", 0]]);
const mcSprite = group("icki", "İçki", "biri", [["Sprite", 0], ["Coca-Cola", 0], ["Coca-Cola Şəkərsiz", 0], ["Fanta", 0], ["Fuse Tea", 0]]);
const mcSauce = group("sous", "Sous", "biri", [["Ketçup", 0], ["Barbekyu", 0], ["Turşa-şirin", 0], ["Şirin çili", 0], ["Sarımsaqlı", 0]]);

/* Supermarketlərin ortaq rəfi ------------------------------------------------ */

const grocery: Menu = {
  "Meyvə-tərəvəz": [
    ["alma", "Alma", "1 kq", 2.4, "Şirin, qırmızı-sarı."],
    ["banan", "Banan", "1 kq", 3.2, "Yetişmiş.", { was: 3.9 }],
    ["portagal", "Portağal", "1 kq", 3, "Sulu, nazik qabıqlı."],
    ["limon", "Limon", "1 kq", 3.6, "Təzə dərilmiş."],
    ["pomidor", "Pomidor", "1 kq", 3.2, "Budaqda."],
    ["xiyar", "Xiyar", "1 kq", 2.6, "Kiçik, xırtıldayan."],
    ["kartof", "Kartof", "1 kq", 1.2, "Qırmızı qabıqlı."],
    ["sogan", "Qırmızı soğan", "1 kq", 1.4, "Salat üçün şirin sort."],
    ["gobelek", "Göbələk", "500 q", 3.8, "Şampinyon."],
    ["bolqar", "Bolqar bibəri", "500 q", 2.9, "Üç rəngdə."],
  ],
  "Süd məhsulları": [
    ["yumurta2", "Yumurta", "10 ədəd", 2.9, "Kənd yumurtası."],
    ["sud", "Süd 3,2%", "1 l", 2.6, "Pasterizə olunmuş."],
    ["qatiq", "Qatıq", "500 q", 2.2, "Qatı, turşuluğu az."],
    ["kefir", "Kefir", "1 l", 2.4, "Yağlılığı 2,5%."],
    ["kere", "Kərə yağı 82%", "200 q", 5.2, "Duzsuz.", { was: 6.1 }],
    ["kesmik", "Kəsmik", "250 q", 2.8, "Dənəli, 5%."],
    ["cedar", "Çedar pendiri", "200 q", 5.4, "Dörd ay yetişib."],
  ],
  "Çörək": [
    ["corek", "Kiçik bulkalar", "4 ədəd", 2, "Küncütlü, taxıllı və sadə."],
    ["baget", "Baget", "1 ədəd", 1.3, "Səhər bişirilir."],
    ["lavas-corek", "Lavaş", "5 ədəd", 1.5, "Nazik."],
    ["tendir", "Təndir çörəyi", "1 ədəd", 0.9, "Günorta və axşam bişirilir."],
  ],
  "Ət və kolbasa": [
    ["salami", "Salyami", "250 q", 7.9, "Quru hislənmiş, mal ətindən."],
    ["tuna-konserv", "Balıq konservi", "160 q", 3.9, "Zeytun yağında."],
    ["qiyme", "Mal əti qiyməsi", "500 q", 8.9, "Yağlılığı 15%."],
    ["sosis", "Sosis", "400 q", 5.6, "Mal ətindən."],
  ],
  "Quru ərzaq": [
    ["heinz", "Heinz ketçup", "570 q", 6.9, "Pomidor ketçupu."],
    ["musli", "Müsli", "500 q", 5.9, "Yulaf, kişmiş, qoz."],
    ["duyu2", "Basmati düyüsü", "1 kq", 5.8, "Uzun dənəli."],
    ["makaron", "Penne makaronu", "500 q", 2.1, "Bərk buğdadan."],
    ["spaqetti", "Spagetti", "500 q", 2.1, "Bərk buğdadan."],
    ["qarabasaq", "Qarabaşaq", "800 q", 3.4, "Qovrulmuş."],
    ["mercimek-dene", "Mərci", "500 q", 2.7, "Qırmızı, yaşıl və qara qarışıq."],
    ["zeytun-yagi", "Zeytun yağı", "500 ml", 13.5, "İlk sıxım.", { was: 15.9 }],
  ],
  "İçki": [
    ["kola", "Coca-Cola", "330 ml", 1.6, "Soyuq kola."],
    ["sprayt", "Sprite", "330 ml", 1.5, "Şüşə butulkada."],
    ["drpepper", "Dr Pepper", "330 ml", 2.4, "Bankada."],
    ["su", "Su", "500 ml", 0.6, "Qazsız."],
    ["portagal-suyu", "Portağal şirəsi", "1 l", 3.9, "Şəkər əlavə olunmayıb."],
    ["kofe", "Kofe dənəsi", "250 q", 11, "Orta qovurma."],
    ["qara-cay", "Qara çay", "250 q", 6.3, "Yarpaq çay."],
  ],
  "Şirniyyat və qəlyanaltı": [
    ["sokolad", "Tünd şokolad", "90 q", 2.7, "Kakao 70%."],
    ["pecenye", "Şokoladlı peçenye", "200 q", 2.9, "Şokolad damlaları ilə."],
    ["cips", "Kartof cipsi", "150 q", 3.1, "Duzlu."],
    ["bal", "Bal", "500 q", 12, "Çöl çiçəkləri.", { out: true }],
    ["findiq", "Fındıq", "250 q", 6.8, "Qabıqlı."],
  ],
  "Dünya markaları": [
    ["nutella", "Nutella", "350 q", 9.9, "Fındıqlı kakao kremi.", { was: 11.5 }],
    ["oreo", "Oreo", "154 q", 3.2, "Kakaolu peçenye, vanil kremi."],
    ["mms", "M&M's", "45 q", 2.2, "Fıstıqlı."],
    ["snickers", "Snickers", "50 q", 1.6, "Fıstıq, karamel, nuqa."],
    ["mars", "Mars", "51 q", 1.6, "Karamel və nuqa."],
    ["bounty", "Bounty", "57 q", 1.7, "Hindqozlu."],
    ["milkyway", "Milky Way", "43 q", 1.5, "Yüngül nuqa."],
    ["kinder-sok", "Kinder Chocolate", "50 q", 2.4, "Südlü içlik."],
    ["toblerone", "Toblerone", "100 q", 5.9, "Bal və badamlı nuqa.", { was: 6.9 }],
    ["skittles", "Skittles", "38 q", 1.8, "Meyvə dadlı."],
    ["doritos", "Doritos", "100 q", 3.6, "Pendirli qarğıdalı cipsi."],
  ],
  "Ev və baxım": [
    ["kagiz", "Tualet kağızı", "8 rulon", 4.9, "Üç qat."],
    ["sungar", "Qab süngəri", "5 ədəd", 1.6, "İki üzlü."],
    ["sabun", "Əl sabunu", "100 q", 1.8, "Zeytun yağlı."],
    ["dis", "Diş fırçası", "1 ədəd", 2.4, "Orta sərtlik."],
    ["deodorant", "Old Spice deodorant", "150 ml", 6.9, "Sprey."],
  ],
};

/** Eyni rəf, hər marketdə öz qiyməti ilə. skip: həmin marketdə olmayan bölmələr */
const shelf = (factor: number, skip: string[] = []): Menu => {
  const by = (n: number) => Math.round(n * factor * 20) / 20;
  return Object.fromEntries(
    Object.entries(grocery).filter(([name]) => !skip.includes(name)).map(([name, rows]) => [
      name,
      rows.map(([key, title, unit, price, text, more]): Row => [key, title, unit, factor === 1 ? price : by(price), text, more?.was && factor !== 1 ? { ...more, was: by(more.was) } : more]),
    ]),
  );
};

/* Menyular ----------------------------------------------------------------- */

export const menus: Record<string, Menu> = {
  mcdonalds: {
    "Kombo menyular": [
      ["bigmac-menyu", "Big Mac menyu", "böyük", 14.5, "Big Mac, böyük fri və içki.", { was: 16.9, groups: [mcCola] }],
      ["bigarch-menyu", "Big Arch menyu", "böyük", 17.9, "Big Arch, böyük fri və içki.", { groups: [mcCola] }],
      ["bigtasty-menyu", "Big Tasty menyu, mal əti", "böyük", 16.9, "Mal ətindən Big Tasty, böyük fri və içki.", { groups: [mcCola] }],
      ["bigtasty-toyuq-menyu", "Big Tasty menyu, toyuq", "böyük", 16.5, "Toyuqlu Big Tasty, böyük fri və içki.", { groups: [mcSprite] }],
      ["mcchicken-menyu", "McChicken menyu", "böyük", 12.5, "McChicken, böyük fri və içki.", { groups: [mcSprite] }],
      ["royal-menyu", "Royal Çizburger menyu", "böyük", 14.9, "Royal Çizburger, böyük fri və içki.", { groups: [mcCola] }],
      ["filet-menyu", "Filet-O-Fish menyu", "böyük", 13.5, "Filet-O-Fish, böyük fri və içki.", { groups: [mcSprite] }],
      ["dabl-cizburger-menyu", "Dabl Çizburger menyu", "böyük", 11.9, "Dabl Çizburger, böyük fri və içki.", { groups: [mcCola] }],
      ["mcmelt-menyu", "Çeddar McMelt menyu", "iri", 14.9, "Çeddar McMelt, iri fri və içki.", { groups: [mcCola] }],
      ["dabl-mcmelt-menyu", "Çeddar Dabl McMelt menyu", "iri", 17.5, "Dabl McMelt, iri fri və içki.", { groups: [mcCola] }],
      ["teriyaki-menyu", "McCrispy Teriyaki menyu", "iri", 15.9, "McCrispy Teriyaki, iri fri və içki.", { groups: [mcSprite] }],
    ],
    "Paylaşmaq üçün": [
      ["aile-kombo", "Ailə Kombo", "1 qutu", 39.9, "İki Happy Meal, Big Mac, McChicken, fri və içkilər.", { was: 45.9 }],
      ["genc-kombo", "Gənc Kombo", "1 qutu", 34.9, "Naggets, burgerlər, fri və içkilər."],
      ["ofis-kombo", "Ofis Kombo", "1 qutu", 44.9, "Big Mac, McChicken, fri və içkilər."],
      ["friends", "Friends menyusu", "1 ədəd", 19.9, "Big Mac, fri, içki, sous və kolleksiya fiquru.", { groups: [mcCola] }],
      ["evde-tek", "Evdə Tək menyusu", "1 ədəd", 18.9, "Burger, Pizza McShaker fri, içki və bayram corabı.", { groups: [mcSize("evde-tek", "Ölçü", [["Orta", 0], ["Böyük", 2.5]])] }],
    ],
    "Happy Meal": [
      ["hm-hamburger", "Happy Meal, Hamburger ilə", "1 qutu", 8.9, "Hamburger, kiçik fri, şirə, pomidor və oyuncaq."],
      ["hm-cizburger", "Happy Meal, Çizburger ilə", "1 qutu", 9.5, "Çizburger, kiçik fri, şirə, pomidor və oyuncaq."],
      ["hm-cikenburger", "Happy Meal, Çikenburger ilə", "1 qutu", 9.5, "Çikenburger, kiçik fri, şirə, pomidor və oyuncaq."],
      ["hm-nuggets", "Happy Meal, McNuggets ilə", "1 qutu", 9.9, "McNuggets, kiçik fri, şirə, pomidor və oyuncaq."],
      ["oyuncaq", "Əlavə oyuncaq", "1 ədəd", 3.5, "Happy Meal kolleksiyasından."],
      ["kitab", "Əlavə kitab", "1 ədəd", 3.5, "Oyuncağın yerinə və ya əlavə olaraq."],
      ["maqnit", "Happy Meal maqniti", "1 ədəd", 2.5, "Soyuducu üçün."],
      ["xeyriyye", "Xeyriyyə ovucu", "1 ədəd", 1, "Xeyriyyə kampaniyasına dəstək."],
    ],
    "Burger və roll": [
      ["bigmac", "Big Mac", "1 ədəd", 8.9, "İki kotlet, çedar, kahı, turşu xiyar, xüsusi sous.", { groups: [burgerExtra] }],
      ["dabl-bigmac", "Dabl Big Mac", "1 ədəd", 12.5, "Dörd kotlet, çedar, kahı, xüsusi sous.", { groups: [burgerExtra] }],
      ["bigarch", "Big Arch", "1 ədəd", 12.9, "İki böyük kotlet, ağ pendir, kahı, soğan, Big Arch sousu.", { groups: [burgerExtra] }],
      ["bigtasty", "Big Tasty, mal əti", "1 ədəd", 11.5, "Böyük kotlet, pendir, pomidor, kahı, Big Tasty sousu.", { groups: [burgerExtra] }],
      ["dabl-bigtasty", "Dabl Big Tasty, mal əti", "1 ədəd", 15.5, "İki böyük kotlet, pendir, pomidor, kahı.", { groups: [burgerExtra] }],
      ["bigtasty-toyuq", "Big Tasty, toyuq", "1 ədəd", 11.2, "Toyuq kotleti, pendir, pomidor, kahı, Big Tasty sousu."],
      ["dabl-bigtasty-toyuq", "Dabl Big Tasty, toyuq", "1 ədəd", 14.9, "İki toyuq kotleti, pendir, pomidor, kahı."],
      ["mccrispy", "McCrispy", "1 ədəd", 9.9, "Xırtıldayan toyuq filesi, kahı, acılı sous."],
      ["royal", "Royal Çizburger", "1 ədəd", 9.5, "Qalın mal əti kotleti, iki dilim çedar.", { groups: [burgerExtra] }],
      ["dabl-royal", "Dabl Royal Çizburger", "1 ədəd", 13.5, "İki qalın kotlet, iki dilim çedar.", { groups: [burgerExtra] }],
      ["mcchicken", "McChicken", "1 ədəd", 6.5, "Toyuq kotleti, kahı, mayonez.", { was: 7.5 }],
      ["dabl-mcchicken", "Dabl McChicken", "1 ədəd", 9.2, "İki toyuq kotleti, kahı, mayonez."],
      ["filet", "Filet-O-Fish", "1 ədəd", 7.5, "Balıq filesi, çedar, tartar sousu."],
      ["dabl-filet", "Dabl Filet-O-Fish", "1 ədəd", 10.5, "İki balıq filesi, çedar, tartar sousu."],
      ["cizburger", "Çizburger", "1 ədəd", 3.9, "Mal əti kotleti, çedar, turşu xiyar, soğan."],
      ["dabl-cizburger", "Dabl Çizburger", "1 ədəd", 6.2, "İki kotlet, iki dilim çedar."],
      ["tripl-cizburger", "Tripl Çizburger", "1 ədəd", 8.5, "Üç kotlet, çedar, turşu xiyar."],
      ["hamburger", "Hamburger", "1 ədəd", 3.4, "Mal əti kotleti, turşu xiyar, soğan, ketçup."],
      ["dabl-hamburger", "Dabl Hamburger", "1 ədəd", 5.5, "İki kotlet, turşu xiyar, soğan, ketçup."],
      ["tripl-hamburger", "Tripl Hamburger", "1 ədəd", 7.6, "Üç kotlet, turşu xiyar, soğan, ketçup."],
      ["cikenburger", "Çikenburger", "1 ədəd", 3.9, "Toyuq kotleti, kahı, mayonez."],
      ["dabl-cikenburger", "Dabl Çikenburger", "1 ədəd", 6.2, "İki toyuq kotleti, kahı, mayonez."],
      ["sezar-roll", "Sezar Roll", "1 ədəd", 7.9, "Toyuq, kahı, pomidor, Sezar sousu, lavaş."],
      ["saurma-roll", "Şaurma Roll", "1 ədəd", 7.9, "Toyuq, tərəvəz və sous lavaşda."],
    ],
    "Dünya dadları": [
      ["mcmelt", "Çeddar McMelt", "1 ədəd", 9.5, "Mal əti kotleti, əridilmiş çedar, tünd bulka. Braziliya dadı."],
      ["dabl-mcmelt", "Çeddar Dabl McMelt", "1 ədəd", 12.9, "İki kotlet, əridilmiş çedar, tünd bulka. Braziliya dadı."],
      ["teriyaki", "McCrispy Teriyaki", "1 ədəd", 10.9, "Xırtıldayan toyuq filesi, teriyaki sousu, kahı. Yaponiya dadı."],
      ["istiotlu-nuggets", "İstiotlu, sarımsaqlı McNuggets", "4 ədəd", 4.5, "Zəncəfil və sarımsaqla. Yaponiya dadı.", { groups: [mcSize("istiotlu-nuggets", "Neçə ədəd?", [["4 ədəd", 0], ["6 ədəd", 1.9], ["9 ədəd", 4.3], ["20 ədəd", 12]])] }],
      ["kajun", "Kajun sousu", "25 ml", 1, "Yüngül acılı."],
    ],
    "Toyuq və krevet": [
      ["mcnuggets", "Chicken McNuggets", "4 ədəd", 3.9, "Xırtıldayan toyuq tikələri, sousu seçin.", { groups: [mcSize("mcnuggets", "Neçə ədəd?", [["4 ədəd", 0], ["6 ədəd", 1.8], ["9 ədəd", 4], ["20 ədəd", 11]]), mcSauce] }],
      ["qanad", "Toyuq qanadları", "3 ədəd", 5.5, "Xırtıldayan, sümüklü.", { groups: [mcSize("qanad", "Neçə ədəd?", [["3 ədəd", 0], ["5 ədəd", 3], ["8 ədəd", 7]]), mcSauce] }],
      ["tenders", "Çiken Tenders", "2 ədəd", 5.2, "Bütöv toyuq filesi.", { groups: [mcSize("tenders", "Neçə ədəd?", [["2 ədəd", 0], ["4 ədəd", 4.5]]), mcSauce] }],
      ["toyuq-sebeti", "Toyuq səbəti", "1 səbət", 18.9, "Tenders, naggets, fri və iki sous."],
      ["krevet", "Krevetlər", "4 ədəd", 7.5, "Panirovkada.", { groups: [mcSize("krevet", "Neçə ədəd?", [["4 ədəd", 0], ["6 ədəd", 3.4]])] }],
    ],
    "Kartof və qəlyanaltı": [
      ["fri", "Kartof fri", "kiçik", 2.6, "Duzlu, isti.", { groups: [mcSize("fri", "Ölçü", [["Kiçik", 0], ["Orta", 0.9], ["Böyük", 1.6], ["Ekstra", 2.4]])] }],
      ["griddies", "Griddies kartofu", "orta", 3.9, "Tor şəklində doğranmış, ədviyyatlı.", { groups: [mcSize("griddies", "Ölçü", [["Orta", 0], ["Böyük", 0.8], ["Ekstra", 1.6]])] }],
      ["pizza-fri", "Pizza McShaker, kartof fri ilə", "1 ədəd", 4.9, "Fri və pizza dadlı ədviyyat: paketdə qarışdırılır."],
      ["tako-fri", "Tako McShaker, kartof fri ilə", "1 ədəd", 4.9, "Fri və tako dadlı ədviyyat: paketdə qarışdırılır."],
      ["pizza-mcshaker", "Pizza McShaker", "1 paket", 1.2, "Yalnız paket və pizza dadlı ədviyyat."],
      ["tako-mcshaker", "Tako McShaker", "1 paket", 1.2, "Yalnız paket və tako dadlı ədviyyat."],
      ["sogan-halqa", "Soğan halqaları", "5 ədəd", 3.5, "Qızardılmış.", { groups: [mcSize("sogan-halqa", "Neçə ədəd?", [["5 ədəd", 0], ["10 ədəd", 2.7]])] }],
    ],
    "Səhər yeməyi": [
      ["seher-2", "Səhər yeməyi kombo", "2 nəfərlik", 13.9, "Ət və yumurtalı maffinlər, haşbraun."],
      ["seher-3", "Səhər yeməyi kombo", "3 nəfərlik", 19.9, "Ət və yumurtalı maffinlər, haşbraun."],
      ["maffin-yumurta", "Maffin, yumurta ilə", "1 ədəd", 4.5, "Yumurta və çedar isti maffində."],
      ["maffin-et-yumurta", "Maffin, ət və yumurta ilə", "1 ədəd", 5.9, "Mal əti kotleti, yumurta, çedar."],
      ["dabl-maffin-yumurta", "Dabl Maffin, ət və yumurta ilə", "1 ədəd", 7.9, "İki kotlet, yumurta, çedar."],
      ["maffin-omlet", "Maffin, omlet ilə", "1 ədəd", 4.5, "Omlet və çedar isti maffində."],
      ["maffin-et-omlet", "Maffin, ət və omlet ilə", "1 ədəd", 5.9, "Mal əti kotleti, omlet, çedar."],
      ["dabl-maffin-omlet", "Dabl Maffin, ət və omlet ilə", "1 ədəd", 7.9, "İki kotlet, omlet, çedar."],
      ["omlet", "Omlet", "1 porsiya", 5.2, "İsti bulka və kərə yağı ilə."],
      ["boyuk-seher", "Böyük səhər yeməyi", "1 porsiya", 8.9, "Omlet, kotlet, haşbraun, bulka, ərik cemi, kərə yağı."],
      ["mctoast", "Pendirli McToast", "1 ədəd", 3.2, "Əridilmiş çedar."],
      ["mctoast-hinduska", "McToast, hinduşka və pendir ilə", "1 ədəd", 3.9, "Hinduşka vetçinası və çedar."],
      ["hasbraun", "Haşbraun", "1 ədəd", 2.2, "Qızardılmış kartof kotleti."],
      ["erik-cem", "Ərik cemi", "1 ədəd", 0.8, "Kiçik qab."],
      ["yag", "Kərə yağı", "1 ədəd", 0.8, "Kiçik qab."],
    ],
    "İçkilər": [
      ["kola", "Coca-Cola", "0,25 l", 2.2, "Buzla.", { groups: [mcSize("kola", "Həcm", mcCups)] }],
      ["kola-zero", "Coca-Cola Şəkərsiz", "0,25 l", 2.2, "Buzla.", { groups: [mcSize("kola-zero", "Həcm", mcCups)] }],
      ["fanta", "Fanta Portağal", "0,25 l", 2.2, "Buzla.", { groups: [mcSize("fanta", "Həcm", mcCups)] }],
      ["sprite", "Sprite", "0,25 l", 2.2, "Buzla.", { groups: [mcSize("sprite", "Həcm", mcCups)] }],
      ["fuse-tea", "Fuse Tea Şaftalı", "0,25 l", 2.3, "Soyuq çay, buzla.", { groups: [mcSize("fuse-tea", "Həcm", mcCups)] }],
      ["alma-sire", "Minute Maid alma şirəsi", "0,25 l", 2.6, "Soyuq.", { groups: [mcSize("alma-sire", "Həcm", mcCups.slice(0, 3))] }],
      ["qazli-su", "Qazlı su", "0,25 l", 1.6, "Buzla.", { groups: [mcSize("qazli-su", "Həcm", mcCups)] }],
      ["cappy", "Cappy şirəsi", "1 ədəd", 2.4, "Albalı, kiçik qutu."],
      ["ayran", "Ayran", "1 ədəd", 1.9, "Butulkada."],
      ["bonaqua", "Bonaqua", "1 ədəd", 1.5, "Qazsız su."],
    ],
    "Milkşeyk və McFlurry": [
      ["seyk-sokolad", "Südlü kokteyl, şokolad", "250 ml", 3.5, "Soyuq və qatı.", { groups: [mcSize("seyk-sokolad", "Həcm", mcShake)] }],
      ["seyk-vanil", "Südlü kokteyl, vanil", "250 ml", 3.5, "Soyuq və qatı.", { groups: [mcSize("seyk-vanil", "Həcm", mcShake)] }],
      ["seyk-ciyelek", "Südlü kokteyl, çiyələk", "250 ml", 3.5, "Soyuq və qatı.", { groups: [mcSize("seyk-ciyelek", "Həcm", mcShake)] }],
      ["mcflurry", "McFlurry Kit-Kat", "1 ədəd", 4.9, "Dondurma və Kit-Kat qırıntısı."],
      ["mcflurry-karamel", "McFlurry Karamel Kit-Kat", "1 ədəd", 5.3, "Dondurma, karamel və Kit-Kat."],
      ["mcflurry-ciyelek", "McFlurry Çiyələk Kit-Kat", "1 ədəd", 5.3, "Dondurma, çiyələk sousu və Kit-Kat."],
      ["mcflurry-kokos", "McFlurry Karamel Kokos", "1 ədəd", 5.5, "Dondurma, karamel və kokos."],
    ],
    "McCafé": [
      ["amerikano", "Amerikano", "0,2 l", 2.5, "Espresso və isti su.", { groups: [mcSize("amerikano", "Həcm", mcCoffee)] }],
      ["latte", "Latte", "0,2 l", 3.2, "Espresso və buxarlanmış süd.", { groups: [mcSize("latte", "Həcm", mcCoffee), milk] }],
      ["espresso", "Espresso", "0,1 l", 2, "Tünd və qısa."],
      ["sudlu-sokolad", "Südlü şokolad", "0,2 l", 3.2, "İsti.", { groups: [mcSize("sudlu-sokolad", "Həcm", mcCoffee)] }],
      ["toffee-latte", "Toffee Nut Latte", "0,3 l", 4.9, "Karamel və qoz dadlı.", { groups: [mcSize("toffee-latte", "Həcm", mcCoffee.slice(1).map(([label], i) => [label, i * 0.8])), milk] }],
      ["pumpkin-latte", "Pumpkin Latte", "0,3 l", 4.9, "Balqabaq və ədviyyatla.", { groups: [mcSize("pumpkin-latte", "Həcm", mcCoffee.slice(1).map(([label], i) => [label, i * 0.8])), milk] }],
      ["spanish-latte", "Spanish Latte", "0,3 l", 4.9, "Soyuq, buzla.", { groups: [mcSize("spanish-latte", "Həcm", mcCoffee.slice(1).map(([label], i) => [label, i * 0.8])), milk] }],
    ],
    "Şirniyyat": [
      ["albali-piroq", "Albalı piroqu", "1 ədəd", 2.9, "Xırtıldayan xəmir, isti albalı içliyi."],
      ["alma-piroq", "Alma piroqu", "1 dilim", 4.5, "Almalı, karamel üzlü."],
      ["cizkeyk", "Amerika sayağı çizkeyk", "1 dilim", 5.5, "Sadə, qaymaqlı."],
      ["cizkeyk-ciyelek", "Çiyələkli çizkeyk", "1 dilim", 5.9, "Üstündə çiyələk."],
      ["cizkeyk-qaragile", "Qarağiləli çizkeyk", "1 ədəd", 5.5, "Şokoladlı keks üzərində."],
      ["mus", "Şokoladlı mus", "1 ədəd", 5.5, "Qat-qat şokolad."],
      ["tartalet-moruq", "Moruq və ağ şokoladlı tartalet", "1 ədəd", 5.2, "Moruq və ağ şokolad kremi."],
      ["tartalet-latte", "Latte Makiato tartalet", "1 ədəd", 5.2, "Kofe və qaymaq kremi."],
      ["donat-sokolad", "Donat, şokoladlı", "1 ədəd", 3.2, "Şokolad içlikli."],
      ["donat-vanil", "Donat, vanil kremli", "1 ədəd", 3.2, "Vanil kremi, şokolad üzlük."],
      ["maffin-plombir", "Maffin, şokolad və plombir", "1 ədəd", 3.9, "Plombir dadlı içlik."],
      ["maffin-sokolad", "Maffin, şokolad", "1 ədəd", 3.5, "Şokolad parçaları ilə."],
      ["maffin-banan", "Maffin, banan", "1 ədəd", 3.5, "Üstündə badam."],
      ["mcpops-sokolad", "McPops, şokoladlı", "1 ədəd", 1.5, "Kiçik donat, şokolad içlikli."],
      ["mcpops-gilemeyve", "McPops, giləmeyvə", "1 ədəd", 1.5, "Kiçik donat, giləmeyvə içlikli."],
      ["kruassan", "Kruassan", "1 ədəd", 2.9, "Kərə yağlı."],
      ["kruassan-pendir", "Pendirli kruassan", "1 ədəd", 4.2, "Dilimlənmiş pendir ilə."],
      ["kruassan-hinduska", "Hinduşka və pendirli kruassan", "1 ədəd", 5.2, "Hinduşka vetçinası və pendir."],
      ["burma", "Kişmişli burma", "1 ədəd", 3.2, "Vanil kremi və kişmiş."],
      ["danis", "Alma və darçınlı daniş", "1 ədəd", 3.2, "Qat-qat xəmir."],
      ["pecenye", "Şokoladlı peçenye", "1 ədəd", 2.5, "Böyük, yumşaq."],
    ],
    "Souslar": [
      ["ketcup", "Ketçup", "25 ml", 0.8, "Pomidor."],
      ["mayonez", "Mayonez", "25 ml", 0.8, "Klassik."],
      ["barbekyu", "Barbekyu sousu", "25 ml", 1, "Hislənmiş dadlı."],
      ["tursa-sirin", "Turşa-şirin sous", "25 ml", 1, "Naggets üçün."],
      ["sirin-cili", "Şirin çili", "25 ml", 1, "Şirin, az acı."],
      ["cili", "Çili sousu", "25 ml", 1, "Acı."],
      ["sarimsaqli", "Sarımsaqlı sous", "25 ml", 1, "Göyərti ilə."],
      ["pendirli", "Pendirli sous", "25 ml", 1, "Yumşaq dadlı."],
      ["kokteyl", "Kokteyl sousu", "25 ml", 1, "Krevet üçün."],
      ["bigtasty-sous", "Big Tasty sousu", "25 ml", 1, "Big Tasty burgerindəki sous."],
      ["dorblu", "Dorblu sousu", "40 ml", 1.6, "Göy pendirlə."],
      ["habanero", "Habanero sousu", "40 ml", 1.6, "Çox acı."],
      ["cedar-sous", "Çeddar pendiri sousu", "80 ml", 2.2, "Fri üçün."],
    ],
  },
  kfc: {
    Toyuq: [
      ["toyuq-file", "Original vedrə", "8 tikə", 19.9, "Bud, qanad və döş, 11 ədviyyat ilə.", { was: 23.9, groups: [heat] }],
      ["qanad", "Hot Wings", "6 ədəd", 8.5, "Acılı qanadlar.", { groups: [wings] }],
      ["strips", "Strips", "5 ədəd", 8.9, "Bütöv toyuq filesi.", { groups: [sauce, heat] }],
      ["popkorn-toyuq", "Popcorn Chicken", "200 q", 7.5, "Bir loxmalıq toyuq.", { groups: [sauce] }],
    ],
    "Burger və rap": [
      ["mcchicken", "Toyuq burger", "1 ədəd", 6.9, "Xırtıldayan file, kahı, mayonez.", { groups: [burgerSet] }],
      ["rap", "Twister", "1 ədəd", 7.2, "Strips, pomidor və kahı lavaşda.", { groups: [heat] }],
    ],
    "Yanında": [
      ["fri", "Kartof fri", "orta", 3.5, "Duzlu, isti."],
      ["kolslo", "Kolslo", "150 q", 2.9, "Kələm və kök salatı."],
      ["kartof-pure", "Kartof püresi", "200 q", 3.4, "Kərə yağı ilə."],
      ["kola", "Coca-Cola", "330 ml", 2.2, "Soyuq kola."],
    ],
  },
  "burger-king": {
    Burger: [
      ["whopper", "Whopper", "1 ədəd", 9.9, "Açıq alovda qril kotlet, pomidor, kahı, soğan.", { was: 11.9, groups: [burgerSet, burgerExtra] }],
      ["cizburger", "Cheeseburger", "1 ədəd", 4.2, "Qril kotlet, çedar, turşu xiyar.", { groups: [burgerSet] }],
      ["ble", "Bekonlu sendviç", "1 ədəd", 7.9, "Mal əti bekonu, kahı, pomidor, tost."],
    ],
    "Yanında": [
      ["sogan-halqa", "Onion Rings", "9 ədəd", 4.5, "Xırtıldayan soğan halqaları.", { groups: [sauce] }],
      ["naggets", "Nuggets", "6 ədəd", 5.5, "Toyuq filesi.", { groups: [sauce] }],
      ["fri", "Kartof fri", "orta", 3.5, "Duzlu, isti."],
    ],
    "Desert və içki": [
      ["sandey", "Çiyələkli sandey", "1 ədəd", 3.9, "Dondurma və çiyələk sousu."],
      ["kola", "Coca-Cola", "330 ml", 2.2, "Soyuq kola."],
    ],
  },
  "papa-johns": {
    Kombolar: [
      ["super5", "Super 5 Kombo", "1 kombo", 15, "Daha yaxşı Super 5 kombolar."],
      ["bbq-kombo", "Çiken BBQ kombo", "1 kombo", 19, "Kiçik Çiken Barbekyu, sarımsaqlı çubuqlar və kartof dilimləri."],
    ],
    "Klassik pizzalar": [
      ["pepperoni", "Klassik Pepperoni", "25 sm", 13.9, "Mal ətindən pepperoni, mozzarella.", { was: 16.9, groups: [pizzaSize, pizzaExtra] }],
      ["marqarita", "Marqarita", "25 sm", 11.9, "Pomidor, mozzarella.", { groups: [pizzaSize, pizzaExtra] }],
      ["super-papa", "Super Papa", "25 sm", 15.9, "Pepperoni, göbələk, bibər, soğan, zeytun.", { groups: [pizzaSize, pizzaExtra] }],
      ["papa-miks", "Papa Miks", "25 sm", 15.9, "Bir pizzada dörd dad.", { groups: [pizzaSize, pizzaExtra] }],
      ["dord-pendir", "4 Pendir", "25 sm", 14.9, "Dörd növ pendir.", { groups: [pizzaSize, pizzaExtra] }],
      ["havay", "Havay", "25 sm", 14.5, "Ananas, mozzarella.", { groups: [pizzaSize, pizzaExtra] }],
      ["vegetarian", "Vegetarian", "25 sm", 13.5, "Bibər, göbələk, zeytun, pomidor.", { groups: [pizzaSize, pizzaExtra] }],
      ["marinera", "Marinera", "25 sm", 14.5, "Göbələk, zeytun, bibər.", { groups: [pizzaSize, pizzaExtra] }],
    ],
    "Toyuqlu pizzalar": [
      ["ciken-bbq", "Çiken Barbekyu", "25 sm", 14.9, "Toyuq, barbekyu sousu.", { groups: [pizzaSize, pizzaExtra] }],
      ["ciken-ranc", "Çiken Ranç", "25 sm", 14.9, "Toyuq, pomidor, ranç sousu.", { groups: [pizzaSize, pizzaExtra] }],
      ["nyu-orleans", "Nyu Orleans", "25 sm", 15.5, "Toyuq, göbələk, sarı sous.", { groups: [pizzaSize, pizzaExtra] }],
      ["ciken-cizburger", "Çiken Çizburger", "25 sm", 15.5, "Toyuq, pendir, burger sousu.", { groups: [pizzaSize, pizzaExtra] }],
      ["ciken-gobelek", "Çiken Göbələk", "25 sm", 14.9, "Toyuq, göbələk.", { groups: [pizzaSize, pizzaExtra] }],
      ["ciken-klab", "Cheddar Çiken Klab", "25 sm", 15.9, "Toyuq, çedar, sous.", { groups: [pizzaSize, pizzaExtra] }],
      ["ciken-parmezan", "Çiken Parmezan", "25 sm", 15.5, "Toyuq, parmezan.", { groups: [pizzaSize, pizzaExtra] }],
    ],
    "Ətli pizzalar": [
      ["qarisiq-et", "Qarışıq Ət", "25 sm", 16.9, "Bir neçə növ ət, mozzarella.", { groups: [pizzaSize, pizzaExtra] }],
      ["qarisiq-et-bbq", "Qarışıq Ət Barbekyu", "25 sm", 16.9, "Bir neçə növ ət, barbekyu sousu.", { groups: [pizzaSize, pizzaExtra] }],
      ["cheddar-burger", "Cheddar Dabl Burger", "25 sm", 16.5, "Mal əti, çedar.", { groups: [pizzaSize, pizzaExtra] }],
      ["dabl-cizburger", "Dabl Çizburger", "25 sm", 16.5, "Mal əti, turşu xiyar, pomidor.", { groups: [pizzaSize, pizzaExtra] }],
      ["little-italya", "Little İtalya", "25 sm", 16.5, "Pepperoni, sosis, zeytun.", { groups: [pizzaSize, pizzaExtra] }],
      ["vestern", "Vestern Barbekyu", "25 sm", 16.5, "Mal əti, barbekyu sousu.", { groups: [pizzaSize, pizzaExtra] }],
      ["rastik", "Rastik", "25 sm", 15.9, "Ət, bibər, soğan.", { groups: [pizzaSize, pizzaExtra] }],
      ["karnaval", "Karnaval", "25 sm", 15.9, "Pepperoni, göbələk, pomidor.", { groups: [pizzaSize, pizzaExtra] }],
    ],
    "Acılı pizzalar": [
      ["spaysi-italyan", "Spaysi İtalyan", "25 sm", 15.9, "Pepperoni və ədviyyatlı sosis.", { groups: [pizzaSize, pizzaExtra] }],
      ["ciken-baffalo", "Çiken Baffalo", "25 sm", 15.5, "Toyuq, Baffalo sousu.", { groups: [pizzaSize, pizzaExtra] }],
      ["qril-parmezan", "Qril Çiken Parmezan", "25 sm", 15.9, "Qril toyuq, xalapenyo, parmezan.", { groups: [pizzaSize, pizzaExtra] }],
      ["hot-spaysi", "Hot and Spaysi", "25 sm", 15.5, "Xalapenyo, pomidor.", { groups: [pizzaSize, pizzaExtra] }],
      ["acili-ciken-ranc", "Acılı Çiken Ranç", "25 sm", 15.5, "Toyuq, xalapenyo, ranç sousu.", { groups: [pizzaSize, pizzaExtra] }],
      ["meksika", "Meksika", "25 sm", 15.5, "Xalapenyo, pomidor, bibər.", { groups: [pizzaSize, pizzaExtra] }],
      ["amerikan-hot", "Amerikan Hot", "25 sm", 14.9, "Pepperoni, xalapenyo.", { groups: [pizzaSize, pizzaExtra] }],
      ["yunan-pizza", "Yunan", "25 sm", 15.5, "Ağ pendir, zeytun, göyərti.", { groups: [pizzaSize, pizzaExtra] }],
      ["acili-vegetarian", "Acılı Vegetarian", "25 sm", 13.9, "Tərəvəz, zeytun, xalapenyo.", { groups: [pizzaSize, pizzaExtra] }],
    ],
    "Croissant pizza": [
      ["croissant-pepperoni", "Croissant Klassik Pepperoni", "1 ədəd", 18.9, "Kənarı hörülmüş kruassan xəmirindən.", { groups: [pizzaExtra] }],
      ["croissant-marqarita", "Croissant Marqarita", "1 ədəd", 16.9, "Kənarı hörülmüş kruassan xəmirindən.", { groups: [pizzaExtra] }],
      ["croissant-bbq", "Croissant Çiken BBQ", "1 ədəd", 18.9, "Kənarı hörülmüş kruassan xəmirindən.", { groups: [pizzaExtra] }],
      ["croissant-orleans", "Croissant Nyu Orleans", "1 ədəd", 18.9, "Kənarı hörülmüş kruassan xəmirindən.", { groups: [pizzaExtra] }],
    ],
    "Sweet Chili və Crispy": [
      ["sweet-meksikan", "Sweet Chili Meksikan", "25 sm", 15.9, "Şirin çili sousu, xalapenyo. Acılı.", { groups: [pizzaSize, pizzaExtra] }],
      ["sweet-pepperoni", "Sweet Chili Pepperoni", "25 sm", 15.5, "Şirin çili sousu, pepperoni.", { groups: [pizzaSize, pizzaExtra] }],
      ["sweet-chicken", "Sweet Chili Chicken", "25 sm", 15.5, "Şirin çili sousu, toyuq.", { groups: [pizzaSize, pizzaExtra] }],
      ["crispy-pepperoni", "Crispy Cheese Pepperoni", "30 sm", 19.9, "Xırtıldayan pendir qatı, pepperoni.", { groups: [pizzaExtra] }],
      ["crispy-pendir", "Crispy 4 Pendir", "30 sm", 19.9, "Xırtıldayan pendir qatı, dörd növ pendir.", { groups: [pizzaExtra] }],
      ["crispy-italyan", "Crispy Cheese Spaysi İtalyan", "30 sm", 20.9, "Xırtıldayan pendir qatı, ədviyyatlı sosis. Acılı.", { groups: [pizzaExtra] }],
      ["crispy-ranc", "Crispy Cheese Çiken Ranç", "30 sm", 20.9, "Xırtıldayan pendir qatı, toyuq, ranç sousu.", { groups: [pizzaExtra] }],
    ],
    "Sendviçlər": [
      ["sendvic-bbq", "Çiken Barbekyu sendviç", "1 ədəd", 8.9, "Toyuq, barbekyu sousu, isti çörək."],
      ["sendvic-pepperoni", "Klassik Pepperoni sendviç", "1 ədəd", 8.5, "Pepperoni, pendir, isti çörək."],
      ["sendvic-ranc", "Çiken Ranç sendviç", "1 ədəd", 8.9, "Toyuq, pomidor, ranç sousu."],
      ["sendvic-vestern", "Vestern Barbekyu sendviç", "1 ədəd", 9.5, "Mal əti, barbekyu sousu."],
      ["sendvic-orleans", "Nyu Orleans sendviç", "1 ədəd", 8.9, "Toyuq, göbələk, sarı sous."],
      ["sendvic-super-papa", "Super Papa sendviç", "1 ədəd", 9.5, "Pepperoni, göbələk, bibər, zeytun."],
    ],
    Papadias: [
      ["papadias-bbq", "Çiken BBQ Papadias", "1 ədəd", 9.9, "Qatlanmış nazik pizza xəmirində."],
      ["papadias-italyan", "İtalyan Papadias", "1 ədəd", 9.9, "Qatlanmış nazik pizza xəmirində."],
      ["papadias-orleans", "Nyu Orleans Papadias", "1 ədəd", 9.9, "Qatlanmış nazik pizza xəmirində."],
      ["papadias-cizburger", "Dabl Cheddar Çizburger Papadias", "1 ədəd", 10.5, "Qatlanmış nazik pizza xəmirində."],
      ["papadias-baffalo", "Çiken Baffalo Papadias", "1 ədəd", 9.9, "Qatlanmış nazik pizza xəmirində. Acılı."],
      ["papadias-ranc", "Acılı Çiken Ranç Papadias", "1 ədəd", 9.9, "Qatlanmış nazik pizza xəmirində. Acılı."],
      ["papadias-meksika", "Cheddar Meksika Papadias", "1 ədəd", 9.9, "Qatlanmış nazik pizza xəmirində. Acılı."],
    ],
    Toyuq: [
      ["qanad", "Toyuq qanadları, barbekyu", "6 ədəd", 9.5, "Barbekyu sousunda.", { groups: [wings] }],
      ["qanad-baffalo", "Toyuq qanadları, Baffalo", "6 ədəd", 9.5, "Baffalo sousunda. Acılı.", { groups: [wings] }],
      ["qanad-sweet", "Toyuq qanadları, Sweet Chili", "6 ədəd", 9.9, "Şirin çili sousunda. Yeni.", { groups: [wings] }],
      ["poppers", "Çiken Poppers", "1 porsiya", 7.9, "Bir loxmalıq toyuq, pizza sousu ilə."],
      ["poppers-bbq", "Çiken Poppers BBQ", "1 porsiya", 8.5, "Barbekyu sousu ilə."],
      ["poppers-sweet", "Sweet Chili Çiken Poppers", "1 porsiya", 8.5, "Şirin çili sousu ilə. Yeni."],
    ],
    "Qəlyanaltı": [
      ["sarimsaqli", "Sarımsaqlı çubuqlar", "1 porsiya", 5.5, "Sarımsaq sousunda bişmiş xəmir."],
      ["pendirli-cubuq", "Pendirli çubuqlar", "1 porsiya", 7.5, "Mozzarella ilə."],
      ["kuncutlu-cubuq", "Küncütlü pendirli çubuqlar", "1 porsiya", 7.9, "Mozzarella və küncüt."],
      ["cheddar-cubuq", "Cheddar pendirli çubuqlar", "1 porsiya", 7.9, "Çedar və mozzarella."],
      ["vetcina-cubuq", "Vetçina və göbələkli çubuqlar", "1 porsiya", 8.5, "Pendir, vetçina, göbələk."],
      ["mutekke", "Pendirli mütəkkələr", "1 porsiya", 6.9, "Pendir içlikli, pizza sousu ilə."],
      ["pepperoni-rolls", "Pepperoni Rolls", "8 ədəd", 7.9, "Pepperoni və pendir xəmirdə."],
      ["ciken-rolls", "Çiken Rolls", "1 porsiya", 7.9, "Toyuq və pendir xəmirdə."],
      ["acili-rolls", "Acılı Çiken Rolls", "1 porsiya", 7.9, "Toyuq, pendir, acı bibər."],
      ["cheddar-rolls", "Cheddar Rolls", "1 porsiya", 7.5, "Çedar içlikli."],
      ["kartof", "Kartof dilimləri", "1 porsiya", 4.9, "Sobada bişmiş, ədviyyatlı."],
      ["kalzone-pepperoni", "Kalzone, pepperoni və italyan sosisi", "1 ədəd", 10.9, "Bağlı pizza, pizza sousu ilə."],
      ["kalzone-toyuq", "Kalzone, qril toyuğu və göbələk", "1 ədəd", 10.9, "Bağlı pizza, pizza sousu ilə."],
    ],
    "Pasta və salat": [
      ["pasta-super-papa", "Super Papa pasta", "1 porsiya", 10.9, "Pepperoni, göbələk, bibər, pomidor sousu."],
      ["pasta-ranc", "Çiken Ranç pasta", "1 porsiya", 10.9, "Toyuq və ranç sousu."],
      ["pasta-mama", "Mama pasta", "1 porsiya", 9.9, "Pomidor sousu, pendir."],
      ["salat-sezar", "Sezar salatı", "1 porsiya", 7.9, "Kahı, toyuq, suxari, parmezan."],
      ["salat-tuna", "Tuna salatı", "1 porsiya", 8.5, "Tuna, zeytun, kahı."],
      ["salat-yunan", "Yunan salatı", "1 porsiya", 7.5, "Ağ pendir, zeytun, xiyar, pomidor."],
      ["salat-terevez", "Tərəvəz salatı", "1 porsiya", 5.9, "Xiyar, pomidor, zeytun, kahı."],
    ],
    Desert: [
      ["san-sebastian", "San Sebastian", "1 dilim", 6.9, "Üstü qızardılmış çizkeyk."],
      ["limonlu-cizkeyk", "Limonlu çizkeyk", "1 dilim", 6.5, "Limon kremi ilə."],
      ["sufle", "Şokoladlı sufle", "1 ədəd", 6.9, "İçi axıcı, isti verilir."],
      ["algida-sokolad", "Algida, şokoladlı", "1 ədəd", 4.5, "Kakao və vanil dondurması."],
      ["algida-ciyelek", "Algida, çiyələkli", "1 ədəd", 4.5, "Çiyələk və vanil dondurması."],
    ],
    Souslar: [
      ["sous-sarimsaq", "Sarımsaq sousu", "1 qab", 1.2, "Pizza kənarı üçün."],
      ["sous-ranc", "Ranç sousu", "1 qab", 1.2, "Göyərtili, qaymaqlı."],
      ["sous-bbq", "Barbekyu sousu", "1 qab", 1.2, "Hislənmiş dadlı."],
      ["sous-baffalo", "Baffalo sousu", "1 qab", 1.2, "Acı."],
      ["sous-1000", "1000 Ada sousu", "1 qab", 1.2, "Yumşaq, şirintəhər."],
      ["sous-pizza", "Pizza sousu", "1 qab", 1.2, "Pomidor və ədviyyat."],
      ["pepperoncini", "Pepperonçini", "1 porsiya", 1.5, "Marinad olunmuş bibər."],
    ],
    "İçkilər": [
      ["kola", "Coca-Cola", "330 ml", 2, "Soyuq.", { groups: [pjSize("kola", "Həcm", [["330 ml", 0], ["500 ml", 0.4]])] }],
      ["kola-zero", "Coca-Cola Şəkərsiz", "330 ml", 2, "Soyuq.", { groups: [pjSize("kola-zero", "Həcm", [["330 ml", 0], ["500 ml", 0.4]])] }],
      ["fanta", "Fanta Portağal", "330 ml", 2, "Soyuq.", { groups: [pjSize("fanta", "Həcm", [["330 ml", 0], ["500 ml", 0.4]])] }],
      ["sprite", "Sprite", "330 ml", 2, "Soyuq.", { groups: [pjSize("sprite", "Həcm", [["330 ml", 0], ["500 ml", 0.4]])] }],
      ["fuse-tea", "Fuse Tea", "500 ml", 2.4, "Soyuq çay."],
      ["cappy", "Cappy", "200 ml", 1.8, "Meyvə şirəsi.", { groups: [pjSize("cappy", "Həcm", [["200 ml", 0], ["500 ml", 1]])] }],
      ["bonaqua", "BonAqua", "500 ml", 1.2, "Qazsız su."],
      ["ayran", "Azərsüd ayran", "290 ml", 1.6, "Klassik."],
      ["ayran-nane", "Azərsüd nanəli ayran", "290 ml", 1.6, "Nanə ilə."],
      ["redbull", "Red Bull", "250 ml", 4.5, "Enerji içkisi."],
      ["redbull-zero", "Red Bull Sugar Free", "250 ml", 4.5, "Şəkərsiz."],
      ["redbull-sari", "Red Bull Yellow Edition", "250 ml", 4.5, "Tropik meyvə dadlı."],
    ],
  },
  dominos: {
    Pizza: [
      ["nyu-york", "Nyu-York pizzası", "25 sm", 12.9, "Nazik xəmir, bol mozzarella.", { groups: [pizzaSize, pizzaExtra] }],
      ["pepperoni", "Pepperoni", "25 sm", 13.5, "Mal ətindən pepperoni.", { groups: [pizzaSize, pizzaExtra] }],
      ["pendirli-pizza", "Dörd pendirli", "25 sm", 14.9, "Mozzarella, çedar, parmezan, göy pendir.", { was: 17.5, groups: [pizzaSize, pizzaExtra] }],
      ["havay", "Havay", "25 sm", 13.9, "Hinduşka, ananas, mozzarella.", { groups: [pizzaSize, pizzaExtra] }],
    ],
    "Yanında": [
      ["qanad", "Qanad", "6 ədəd", 9.2, "Acı və ya barbekü.", { groups: [wings, heat] }],
      ["brauni", "Şokoladlı brauni", "1 ədəd", 4.9, "İsti verilir."],
      ["sprayt", "Sprite", "330 ml", 2.2, "Soyuq."],
    ],
  },
  "pizza-hut": {
    Pizza: [
      ["cikaqo", "Dərin formada pizza", "25 sm", 15.5, "Qalın xəmir, üstündə pomidor sousu.", { groups: [pizzaSize, pizzaExtra] }],
      ["gobelekli-pizza", "Göbələk və zeytun", "25 sm", 14.2, "Hinduşka, göbələk, ənginar, zeytun.", { was: 16.5, groups: [pizzaSize, pizzaExtra] }],
      ["kalzone", "Kalzone", "1 ədəd", 11.5, "Bağlı pizza, içi pendir və pomidor."],
    ],
    "Yanında": [
      ["lazanya", "Lazanya", "350 q", 10.9, "Mal əti qiyməsi, beşamel."],
      ["sezar", "Sezar salatı", "280 q", 8.9, "Kahı, parmezan, suxarı."],
      ["kola", "Coca-Cola", "330 ml", 2.4, "Soyuq kola."],
    ],
  },
  starbucks: {
    "İsti kofe": [
      ["latte", "Caffè Latte", "250 ml", 6.2, "Espresso və isti süd.", { groups: [cup, milk] }],
      ["makiato", "Latte Macchiato", "250 ml", 6.8, "Qat-qat süd və espresso.", { groups: [cup, milk] }],
      ["mokka", "Caffè Mocha", "250 ml", 6.9, "Espresso, süd, şokolad.", { groups: [cup, milk] }],
      ["amerikano", "Caffè Americano", "250 ml", 4.9, "Espresso və isti su.", { groups: [cup] }],
    ],
    Soyuq: [
      ["frappucino", "Strawberry Frappuccino", "350 ml", 8.5, "Buz, süd, çiyələk, çalınmış qaymaq.", { was: 9.9, groups: [cup] }],
      ["kold-bryu", "Iced Caffè Latte", "350 ml", 6.5, "Espresso, soyuq süd, buz."],
      ["matca", "Matcha Latte", "350 ml", 7.9, "Yapon yaşıl çayı və süd.", { groups: [milk] }],
    ],
    "Şirniyyat": [
      ["maffin", "Şokoladlı maffin", "1 ədəd", 4.5, "Şokolad damlaları ilə."],
      ["kruassan", "Kruassan", "1 ədəd", 3.9, "Kərə yağlı."],
      ["cizkeyk", "Çizkeyk", "1 dilim", 7.2, "Giləmeyvə ilə."],
    ],
  },
  costa: {
    Kofe: [
      ["flet-uayt", "Flat White", "250 ml", 5.9, "İki espresso, məxmər süd.", { groups: [cup, milk] }],
      ["kapucino", "Kapuçino", "250 ml", 5.5, "Kakao səpilmiş süd köpüyü.", { groups: [cup, milk] }],
      ["amerikano", "Americano", "250 ml", 4.5, "Espresso və isti su."],
      ["isti-sokolad", "İsti şokolad", "250 ml", 6.2, "Marşmellou ilə.", { was: 7.2, groups: [cup, milk] }],
    ],
    Yemək: [
      ["ble", "BLT tost", "1 ədəd", 7.5, "Mal əti bekonu, kahı, pomidor."],
      ["maffin", "Maffin", "1 ədəd", 4.2, "Şokoladlı."],
      ["kok-tortu", "Kök tortu", "1 dilim", 6.5, "Qoz və krem pendir."],
    ],
  },
  subway: {
    "Sendviç": [
      ["sab", "Italian B.M.T.", "15 sm", 7.9, "Salyami, pepperoni, hinduşka, tərəvəz.", { groups: [subSize, subBread, heat] }],
      ["tuna", "Tuna", "15 sm", 7.5, "Tunes, mayonez, tərəvəz.", { groups: [subSize, subBread] }],
      ["frikadel-sab", "Meatball Marinara", "15 sm", 8.2, "Ət kürələri, marinara, ərimiş pendir.", { was: 9.5, groups: [subSize, subBread] }],
      ["rap", "Toyuqlu rap", "1 ədəd", 7.9, "Toyuq filesi, kahı, pomidor."],
    ],
    "Yanında": [
      ["pecenye", "Cookie", "1 ədəd", 1.9, "Şokolad damlaları ilə."],
      ["kobb", "Toyuqlu salat", "300 q", 8.5, "Toyuq, yumurta, kahı, qarğıdalı."],
      ["kola", "Coca-Cola", "330 ml", 2.2, "Soyuq kola."],
    ],
  },
  cinnabon: {
    Rulet: [
      ["darcin", "Darçınlı rulet", "1 ədəd", 6.5, "Darçın və şəkər, isti verilir."],
      ["strudel", "Almalı ştrudel", "1 ədəd", 6.9, "Alma, darçın, kişmiş.", { was: 7.9 }],
      ["brauni", "Brauni", "1 ədəd", 4.9, "Tünd şokolad."],
    ],
    "İçki": [
      ["kapucino", "Kapuçino", "250 ml", 4.9, "Espresso və süd köpüyü.", { groups: [cup, milk] }],
      ["isti-sokolad", "İsti şokolad", "250 ml", 5.9, "Marşmellou ilə."],
    ],
  },
  dunkin: {
    Donat: [
      ["donat", "Glazed", "1 ədəd", 2.9, "Şəkər qlazurlu klassik donat.", { groups: [donuts] }],
      ["boston", "Boston kremli pay", "1 dilim", 5.5, "Vanil kremi, üstü şokolad."],
      ["maffin", "Maffin", "1 ədəd", 3.9, "Şokoladlı."],
    ],
    "Səhər yeməyi": [
      ["beygl", "Küncütlü beygl", "1 ədəd", 3.5, "Krem pendir ilə.", { was: 4.2 }],
      ["ble", "Bekonlu tost", "1 ədəd", 6.9, "Mal əti bekonu, kahı, pomidor."],
    ],
    Kofe: [
      ["latte", "Latte", "250 ml", 4.9, "Espresso və isti süd.", { groups: [cup, milk] }],
      ["amerikano", "Americano", "250 ml", 3.9, "Espresso və isti su."],
    ],
  },
  baskin: {
    Dondurma: [
      ["ciyelek-dondurma", "Çiyələkli", "1 kürə", 3.5, "Vafli külahda.", { groups: [scoops] }],
      ["cokolad-dondurma", "Şokoladlı", "1 kürə", 3.5, "Vafli külahda.", { groups: [scoops] }],
      ["dondurma", "Vanilli", "1 kürə", 3.5, "Vafli külahda.", { groups: [scoops] }],
      ["sorbet", "Moruq sorbeti", "1 kürə", 3.5, "Südsüz.", { groups: [scoops] }],
    ],
    Desert: [
      ["banan-split", "Banana Split", "1 ədəd", 9.5, "Üç kürə, banan, şokolad, albalı.", { was: 11 }],
      ["sandey", "Sandey", "1 ədəd", 6.5, "Dondurma, çiyələk, qaymaq."],
      ["dondurma-tort", "Dondurma tortu", "1 kq", 32, "8 nəfərlik."],
    ],
  },
  "saurma-n1": {
    "Şaurma": [
      ["durum", "Toyuq şaurma", "350 q", 4.5, "Toyuq, pomidor, turşu, lavaş.", { groups: [heat, sauce] }],
      ["gyro", "Kartoflu şaurma", "400 q", 5.5, "İçində fri və ət dönəri.", { was: 6.5, groups: [heat, sauce] }],
      ["falafel", "Falafel", "8 ədəd", 4.9, "Ətsiz, noxud köftəsi."],
    ],
    "Yanında": [
      ["fri", "Kartof fri", "180 q", 2.9, "Duzlu."],
      ["ayran", "Ayran", "300 ml", 1.2, "Soyuq, köpüklü."],
      ["kola", "Coca-Cola", "330 ml", 1.9, "Soyuq kola."],
    ],
  },
  samfi: {
    "İsti yeməklər": [
      ["iskender", "İskəndər kabab", "350 q", 12.9, "Dönər, pide, pomidor sousu, qatıq."],
      ["lahmacun", "Lahmacun", "1 ədəd", 4.5, "Nazik xəmir, ətli içlik, limon.", { was: 5.5 }],
      ["pita", "Pita", "2 ədəd", 2.5, "İsti, yumşaq çörək."],
      ["ciy-kofte", "Çiy köftə", "8 ədəd", 5.9, "Ətsiz, bulqur və ədviyyat.", { groups: [heat] }],
    ],
    "Salat və şirniyyat": [
      ["tabbule", "Tabule", "250 q", 5.5, "Cəfəri, bulqur, pomidor, limon."],
      ["hummus", "Humus", "200 q", 4.9, "Noxud, tahin."],
      ["kunefe", "Künəfə", "1 porsiya", 7.5, "İsti pendir, şirə, püstə."],
      ["ayran", "Ayran", "300 ml", 1.5, "Soyuq."],
    ],
  },
  coffeein: {
    Kofe: [
      ["mokka", "Mokka", "250 ml", 5.5, "Espresso, süd, şokolad.", { groups: [cup, milk] }],
      ["latte", "Latte", "250 ml", 4.9, "Espresso və isti süd.", { groups: [cup, milk] }],
      ["flet-uayt", "Flat white", "200 ml", 4.9, "İki espresso, məxmər süd.", { groups: [milk] }],
      ["espresso", "Espresso", "40 ml", 2.5, "Tünd qovurma."],
      ["smuzi", "Kivili smuzi", "300 ml", 6.5, "Kivi, alma, nanə.", { was: 7.5 }],
    ],
    Yemək: [
      ["avokado", "Avokadolu tost", "2 dilim", 8.5, "Çovdar çörəyi, limon."],
      ["kruassan", "Kruassan", "1 ədəd", 3.2, "Kərə yağlı."],
      ["cizkeyk", "Çizkeyk", "1 dilim", 6.5, "Giləmeyvə ilə."],
    ],
  },
  corekci: {
    "Çörək": [
      ["turs-xemir", "Kənd çörəyi", "700 q", 3.2, "Turş xəmirdən, odunda."],
      ["baget", "Baget", "1 ədəd", 1.3, "Səhər və axşam bişirilir."],
      ["tendir", "Təndir çörəyi", "1 ədəd", 0.9, "Təndirdən isti."],
      ["fokacca", "Fokaçça", "1 dilim", 2.9, "Zeytun yağı və rozmarin."],
      ["beygl", "Küncütlü beygl", "1 ədəd", 1.9, "Suda pörtlədilir, sonra bişir."],
    ],
    "Xəmir işi": [
      ["simit", "Simit", "1 ədəd", 0.8, "Küncütlü."],
      ["borek", "Ətli börək", "1 dilim", 2.5, "Nazik yuxa, mal əti.", { was: 3 }],
      ["bulka", "Südlü bulka", "4 ədəd", 2.4, "Yumşaq, küncütlü."],
      ["pretsel", "Pretsel dəsti", "300 q", 4.5, "Duzlu və şəkərli."],
    ],
  },
  azcake: {
    "Bütöv tort": [
      ["qara-mese", "Qara meşə", "1,2 kq", 32, "Şokolad biskviti, qaymaq, albalı.", { was: 38 }],
      ["tort", "Şokoladlı tort", "1 kq", 26, "8–10 nəfərlik."],
    ],
    Dilim: [
      ["qirmizi-mexmer", "Qırmızı məxmər", "1 dilim", 6.5, "Krem pendirli."],
      ["medovik", "Medovik", "1 dilim", 5.5, "Ballı qatlar, xama kremi."],
      ["milfoy", "Napoleon", "1 dilim", 5.5, "Qat-qat xəmir, vanil kremi."],
      ["kok-tortu", "Kök tortu", "1 dilim", 5.9, "Qoz və darçın."],
      ["profitrol", "Profitrol", "4 ədəd", 6.9, "İçi krem, üstü şokolad."],
      ["kapkeyk", "Kapkeyk", "2 ədəd", 5.2, "Çiyələk və şokolad."],
    ],
  },
  tiflis: {
    "İsti yeməklər": [
      ["xacapuri", "Xaçapuri", "1 ədəd", 9.5, "İçi suluquni pendiri.", { was: 11 }],
      ["xinkali", "Xinkali", "5 ədəd", 8.5, "Sulu ətli xəmir."],
      ["satsivi", "Satsivi", "300 q", 11.5, "Toyuq, qoz sousu. Soyuq verilir."],
      ["lobio", "Lobio", "300 q", 6.9, "Lobya, keşniş, ədviyyat."],
      ["xarco", "Xarço", "350 ml", 7.5, "Mal əti, düyü, alça turşusu.", { groups: [heat] }],
    ],
    "İçki": [["limonad", "Tarxun limonadı", "400 ml", 3.5, "Evdə hazırlanır."]],
  },
  toskana: {
    Pasta: [
      ["karbonara", "Karbonara", "320 q", 11.9, "Yumurta, parmezan, mal əti bekonu."],
      ["bolonez", "Bolonez", "350 q", 11.5, "Yavaş bişmiş ət sousu.", { was: 13.5 }],
      ["ravioli", "Ravioli", "280 q", 12.5, "İçi rikotta və ispanaq."],
      ["nyokki", "Nyokki", "300 q", 10.9, "Kartof xəmiri, adaçayı yağı."],
      ["rizotto", "Göbələkli rizotto", "320 q", 12.9, "Arborio düyüsü, parmezan."],
    ],
    "Qəlyanaltı və şorba": [
      ["brusketta", "Brusketta", "2 ədəd", 6.5, "Pomidor, sarımsaq, pendir."],
      ["kapreze", "Kapreze", "250 q", 9.5, "Mozzarella, pomidor, reyhan."],
      ["minestrone", "Minestrone", "350 ml", 6.9, "Tərəvəz şorbası."],
    ],
    Desert: [
      ["panna-kotta", "Panna kotta", "1 ədəd", 6.2, "Vanil və qaymaq."],
      ["tiramisu", "Tiramisu", "1 dilim", 6.9, "Maskarpone, espresso."],
    ],
  },
  bombey: {
    "Əsas yeməklər": [
      ["biryani", "Toyuqlu biryani", "450 q", 12.5, "Basmati düyüsü, zəfəran, ədviyyat.", { groups: [heat] }],
      ["kere-toyuq", "Kərə yağlı toyuq", "350 q", 13.5, "Pomidorlu, qaymaqlı sous.", { groups: [heat] }],
      ["tikka", "Tikka masala", "350 q", 13.9, "Közdə toyuq, masala sousu.", { was: 15.9, groups: [heat] }],
      ["palak", "Palak panir", "350 q", 11.5, "İspanaq və pendir. Ətsiz."],
    ],
    "Yanında": [
      ["samosa", "Samosa", "4 ədəd", 5.5, "Kartof və noxudlu."],
      ["naan", "Naan", "1 ədəd", 2.5, "Təndirdə bişir."],
      ["lassi", "Lassi", "300 ml", 4.2, "Qatıqlı içki, hil ilə."],
    ],
  },
  meksika: {
    "Əsas yeməklər": [
      ["tako", "Tako", "3 ədəd", 9.5, "Mal əti, soğan, keşniş, laym.", { groups: [heat] }],
      ["burrito", "Burrito", "400 q", 9.9, "Toyuq, düyü, lobya, pendir.", { was: 11.5, groups: [heat] }],
      ["kesadilya", "Kesadilya", "2 ədəd", 8.5, "Ərimiş pendir və tərəvəz."],
      ["nacos", "Naços", "300 q", 7.9, "Qarğıdalı cipsi, pendir, zeytun.", { groups: [heat] }],
    ],
    "Yanında": [
      ["quakamole", "Quakamole", "200 q", 6.5, "Avokado, laym, keşniş."],
      ["curro", "Çurros", "5 ədəd", 6.9, "İsti şokolada batırıb yeyin."],
      ["limonad", "Laymlı limonad", "400 ml", 3.5, "Az şəkərli."],
    ],
  },
  yasil: {
    "Kasa və salat": [
      ["poke", "Tunesli poke", "350 q", 14.5, "Tunes, soya sousu, küncüt."],
      ["kobb", "Kobb salatı", "350 q", 11.5, "Toyuq, yumurta, avokado, göy pendir.", { was: 13 }],
      ["yunan", "Yunan salatı", "300 q", 8.9, "Feta, pomidor, xiyar, zeytun."],
      ["sezar", "Sezar salatı", "280 q", 9.5, "Kahı, parmezan, suxarı."],
    ],
    "Səhər və smuzi": [
      ["qranola", "Qranola", "300 q", 7.5, "Qatıq, yulaf, meyvə."],
      ["meyve-salat", "Meyvə salatı", "300 q", 7.9, "Nar, kivi, portağal."],
      ["smuzi", "Yaşıl smuzi", "300 ml", 6.9, "Kivi, alma, nanə."],
      ["avokado", "Avokadolu tost", "2 dilim", 8.9, "Çovdar çörəyi, limon."],
    ],
  },
  grandmart: shelf(0.98),
  bolmart: shelf(1.03, ["Ev və baxım"]),
  vumart: shelf(0.96),
  megastore: shelf(0.95),
  sephora: {
    Makiyaj: [
      ["tus", "Kirpik tuşu", "10 ml", 38, "Həcm verən."],
      ["kolge", "Göz kölgəsi palitrası", "88 rəng", 65, "Mat və parıltılı.", { was: 79 }],
      ["pudra", "Səpələnən pudra", "15 q", 42, "Üç tonda.", { groups: [tone] }],
      ["tonal", "BB krem", "30 ml", 55, "Yüngül tonal örtük.", { groups: [tone] }],
      ["dirnaq", "Dırnaq lakı", "10 ml", 14, "Tez quruyur."],
    ],
    "Aksesuar və ətir": [
      ["firca", "Makiyaj dəsti", "1 dəst", 89, "Fırçalar və palitra."],
      ["kirpik", "Kirpik qıvırıcısı", "1 ədəd", 19, "Metal."],
      ["chanel", "Chanel N°5", "50 ml", 245, "Eau de parfum."],
    ],
  },
  loccitane: {
    "Dəriyə baxım": [
      ["si", "Şi yağı", "150 ml", 62, "Quru dəri üçün.", { was: 72 }],
      ["krem", "Əl kremi", "75 ml", 39, "Şi yağı ilə."],
      ["gul-suyu", "Gül suyu", "200 ml", 45, "Üz üçün tonik."],
      ["sabun", "Zeytun yağlı sabun", "100 q", 14, "Marsel üsulu."],
    ],
    "Ətir": [
      ["lavanda", "Lavanda dəstəsi", "1 dəstə", 18, "Qurudulmuş."],
      ["efir-yag", "Rozmarin efir yağı", "10 ml", 35, "Saf yağ."],
    ],
  },
  ispace: {
    "iPad və Pencil": [
      ["ipad-air", "iPad Air", "128 GB", 1399, "Boz rəngdə.", { was: 1499, groups: [isSize("ipad-air", "Ekran", [["11 düym", 0], ["13 düym", 400]])] }],
      ["ipad", "iPad", "128 GB", 899, "Dörd rəngdə.", { groups: [group("reng", "Rəng", "biri", [["Gümüşü", 0], ["Sarı", 0], ["Çəhrayı", 0], ["Mavi", 0]])] }],
      ["pencil-pro", "Apple Pencil Pro", "1 ədəd", 299, "iPad üçün qələm."],
      ["pencil", "Apple Pencil (USB-C)", "1 ədəd", 199, "iPad üçün qələm."],
      ["pencil-uc", "Apple Pencil ucluğu", "4 ədəd", 49, "Əvəzedici ucluqlar."],
      ["mk-pro", "Magic Keyboard, iPad Pro üçün", "1 ədəd", 749, "M4 modeli üçün, rus düzümü.", { groups: [isSize("mk-pro", "Ölçü və rəng", [["11 düym, ağ", 0], ["13 düym, ağ", 100], ["13 düym, qara", 100]])] }],
      ["mk-air", "Magic Keyboard, iPad Air üçün", "11 düym", 649, "M3 modeli üçün, rus düzümü."],
      ["ipad-qab", "iPad üçün qoruyucu qab", "1 ədəd", 129, "Qara, bağlanan."],
      ["ekran", "Blackview ekran", "1 ədəd", 449, "Qatlanan altlıqla."],
    ],
    "Klaviatura": [
      ["magic-keyboard", "Apple Magic Keyboard", "1 ədəd", 249, "Ağ, rus düzümü."],
      ["trackpad", "Apple Magic Trackpad", "1 ədəd", 329, "Ağ, Multi-Touch səth."],
      ["mx-keys", "Logitech MX Keys S", "1 ədəd", 289, "Açıq boz, tam ölçülü.", { was: 329 }],
      ["k380", "Logitech K380", "1 ədəd", 99, "Bluetooth, tünd boz."],
      ["pebble-keys", "Logitech Pebble Keys 2 K380s", "1 ədəd", 109, "Bluetooth, ağ."],
      ["keys-to-go", "Logitech Keys-To-Go 2", "1 ədəd", 189, "Nazik, Bluetooth."],
      ["pop-icon", "Logitech POP Icon Combo", "1 dəst", 169, "Klaviatura və siçan."],
      ["keypad", "Satechi Slim rəqəm bloku", "1 ədəd", 109, "Simsiz, gümüşü."],
      ["keypad-slim", "Satechi Slim rəqəm bloku, Bluetooth", "1 ədəd", 119, "Alüminium, şarj olunur."],
      ["keypad-ext", "Satechi Extended rəqəm bloku", "1 ədəd", 139, "Alüminium, gümüşü."],
    ],
    "Siçan": [
      ["magic-mouse", "Apple Magic Mouse", "1 ədəd", 219, "Simsiz, ağ."],
      ["mx-master-4", "Logitech MX Master 4", "1 ədəd", 349, "Simsiz, qrafit."],
      ["mx-master-3s", "Logitech MX Master 3S", "1 ədəd", 259, "Simsiz, qrafit.", { was: 299 }],
      ["mx-anywhere", "Logitech MX Anywhere 3S", "1 ədəd", 219, "Yığcam, qrafit."],
      ["mx-vertical", "Logitech MX Vertical", "1 ədəd", 249, "Şaquli tutuş, qrafit."],
      ["m650", "Logitech M650 Signature", "1 ədəd", 99, "Bluetooth.", { groups: [isColor("m650", "Ağ", "Çəhrayı")] }],
      ["pebble-mouse", "Logitech Pebble Mouse 2", "1 ədəd", 79, "Bluetooth, nazik.", { groups: [isColor("pebble-mouse", "Qrafit", "Ağ", "Çəhrayı")] }],
      ["m240", "Logitech M240", "1 ədəd", 55, "Bluetooth, səssiz."],
      ["m196", "Logitech M196", "1 ədəd", 39, "Bluetooth.", { groups: [isColor("m196", "Qrafit", "Ağ")] }],
      ["g502", "Logitech G502 X Plus", "1 ədəd", 349, "Oyun siçanı, RGB işıqlı."],
      ["g-pro-2", "Logitech G Pro X Superlight 2", "1 ədəd", 369, "Oyun siçanı, qara."],
      ["g-pro-dex", "Logitech G Pro X Superlight 2 DEX", "1 ədəd", 389, "Oyun siçanı.", { groups: [isColor("g-pro-dex", "Ağ", "Qara")] }],
      ["g-pro-2c", "Logitech G Pro X Superlight 2c", "1 ədəd", 369, "Yığcam oyun siçanı."],
      ["slim-ex", "Satechi Slim EX", "1 ədəd", 119, "Simsiz.", { groups: [isColor("slim-ex", "Gümüşü", "Çəhrayı", "Yaşıl")] }],
      ["onthego-mouse", "Satechi OntheGo siçan", "1 ədəd", 99, "Simsiz, yığcam.", { groups: [isColor("onthego-mouse", "Qum", "Qara")] }],
      ["onclick", "Canyon OnClick 24", "1 ədəd", 45, "Simsiz, şəffaf gövdə.", { was: 55, groups: [isColor("onclick", "Mavi", "Qara", "Çəhrayı", "Ağ")] }],
    ],
    "Powerbank": [
      ["belkin-20k", "Belkin powerbank, 20 000 mAh", "65 Vt", 199, "Rəqəmsal ekranlı."],
      ["belkin-8k", "Belkin Qi2 powerbank, 8 000 mAh", "1 ədəd", 159, "Maqnitli, dayaqlı."],
      ["belkin-10k", "Belkin BoostCharge, 10 000 mAh", "1 ədəd", 149, "Maqnitli, nazik."],
      ["satechi-10k", "Satechi Qi2 powerbank, 10 000 mAh", "1 ədəd", 189, "Maqnitli, dayaqlı."],
      ["satechi-5k", "Satechi Qi2 powerbank, 5 000 mAh", "1 ədəd", 149, "Maqnitli, dayaqlı."],
      ["pitaka", "Pitaka Sunset Qi2 powerbank", "1 ədəd", 179, "Toxunma naxışlı."],
      ["onpower-600", "Canyon OnPower 600, 20 000 mAh", "1 ədəd", 89, "Kabeli üstündə.", { was: 109 }],
      ["onpower-511", "Canyon OnPower 511, 10 000 mAh", "20 Vt", 79, "Maqnitli."],
      ["powerbank-5k", "Maqnitli powerbank, 5 000 mAh", "1 ədəd", 129, "Type-C, simsiz şarj."],
      ["alogic-roam", "Alogic Roam 6-in-1, 21 000 mAh", "1 ədəd", 399, "Telefon, saat və qulaqlıq üçün."],
    ],
    "Şarj adapteri": [
      ["apple-20", "Apple USB-C adapter, 20 Vt", "1 ədəd", 59, "Kabelsiz."],
      ["apple-30", "Apple USB-C adapter, 30 Vt", "1 ədəd", 89, "Kabelsiz."],
      ["apple-40", "Apple Dynamic adapter, 40 Vt", "1 ədəd", 109, "Ən çoxu 60 Vt."],
      ["apple-70", "Apple USB-C adapter, 70 Vt", "1 ədəd", 149, "MacBook üçün."],
      ["apple-96", "Apple USB-C adapter, 96 Vt", "1 ədəd", 189, "MacBook üçün."],
      ["belkin-25", "Belkin adapter, 25 Vt", "1 ədəd", 45, "USB-C.", { groups: [isColor("belkin-25", "Qara", "Ağ")] }],
      ["belkin-45", "Belkin adapter, 45 Vt", "1 ədəd", 69, "USB-C, ağ."],
      ["belkin-50", "Belkin adapter, 50 Vt", "2 × USB-C", 85, "Eyni anda iki cihaz.", { groups: [isColor("belkin-50", "Qara", "Ağ")] }],
      ["belkin-50-kabel", "Belkin adapter və kabel, 50 Vt", "2 × USB-C", 99, "Kabel içindədir."],
      ["belkin-67", "Belkin adapter, 67 Vt", "2 × USB-C", 109, "Ağ."],
      ["belkin-100", "Belkin səyahət adapteri, 100 Vt", "3 çıxış", 159, "Başlığı dəyişir."],
      ["belkin-70", "Belkin səyahət adapteri, 70 Vt", "3 çıxış", 129, "Başlığı dəyişir."],
      ["canyon-100", "Canyon GaN adapter, 100 Vt", "4 çıxış", 99, "3 USB-C, 1 USB-A.", { was: 119 }],
      ["canyon-150", "Canyon GaN adapter, 150 Vt", "4 çıxış", 129, "3 USB-C, 1 USB-A."],
      ["canyon-65", "Canyon GaN adapter, 65 Vt", "3 çıxış", 59, "2 USB-C, 1 USB-A."],
      ["canyon-45", "Canyon GaN adapter, 45 Vt", "2 × USB-C", 45, "Ağ."],
      ["canyon-30", "Canyon OnCharge, 30 Vt", "1 ədəd", 29, "USB-C, bənövşəyi."],
      ["one-kit", "One Power Kit, 35 Vt", "1 dəst", 59, "Adapter və kabel.", { groups: [isColor("one-kit", "Boz", "Çəhrayı", "Sarı")] }],
    ],
    "Simsiz və avtomobil şarjı": [
      ["magsafe", "Apple MagSafe Charger", "1 ədəd", 129, "iPhone üçün.", { groups: [isSize("magsafe", "Uzunluq", [["1 m", 0], ["2 m", 30]])] }],
      ["belkin-3in1", "Belkin 3-ü 1-də Qi2 şarj", "25 Vt", 299, "Qatlanan.", { was: 349, groups: [isColor("belkin-3in1", "Ağ", "Qara")] }],
      ["belkin-2in1", "Belkin 2-si 1-də Qi2 şarj", "25 Vt", 229, "Qatlanan, qara."],
      ["satechi-2in1", "Satechi OntheGo 2-si 1-də şarj", "1 ədəd", 169, "Telefon və saat üçün."],
      ["canyon-4in1", "Canyon 4-ü 1-də şarj stansiyası", "30 Vt", 149, "Simsiz.", { groups: [isColor("canyon-4in1", "Qara", "Ağ")] }],
      ["satechi-avto", "Satechi Qi2 avtomobil şarjı", "1 ədəd", 139, "Maqnitli tutacaq."],
      ["ongrip", "Canyon OnGrip 105 avtomobil şarjı", "15 Vt", 79, "Maqnitli tutacaq.", { groups: [isColor("ongrip", "Qara", "Ağ")] }],
      ["belkin-avto", "Belkin avtomobil adapteri, 42 Vt", "2 çıxış", 59, "USB-C və USB-A."],
      ["ondrive-85", "Canyon OnDrive 85", "85 Vt", 55, "USB-C və USB-A."],
      ["ondrive-60", "Canyon OnDrive 60", "60 Vt", 45, "2 USB-C."],
    ],
    "Kabel": [
      ["apple-60", "Apple USB-C kabel, 60 Vt", "1 m", 49, "Hörmə."],
      ["apple-240", "Apple USB-C kabel, 240 Vt", "2 m", 79, "Hörmə."],
      ["apple-lightning", "Apple USB-C – Lightning kabel", "1 ədəd", 49, "iPhone üçün.", { groups: [isSize("apple-lightning", "Uzunluq", [["1 m", 0], ["2 m", 30]])] }],
      ["apple-usb", "Apple Lightning – USB kabel", "1 m", 45, "iPhone üçün."],
      ["tb5", "Apple Thunderbolt 5 Pro kabel", "1 m", 179, "Qara, hörmə."],
      ["tb4", "Apple Thunderbolt 4 Pro kabel", "1 ədəd", 199, "Qara, hörmə.", { groups: [isSize("tb4", "Uzunluq", [["1,8 m", 0], ["3 m", 100]])] }],
      ["satechi-tb5", "Satechi Thunderbolt 5 Pro kabel", "1 ədəd", 139, "Qara."],
      ["belkin-cc", "Belkin USB-C kabel", "1 m", 25, "USB-C – USB-C.", { groups: [isColor("belkin-cc", "Qara", "Ağ")] }],
      ["belkin-horme", "Belkin hörmə USB-C kabel", "1 m", 35, "USB-C – USB-C.", { groups: [isColor("belkin-horme", "Qara", "Ağ")] }],
      ["belkin-240", "Belkin USB-C kabel, 240 Vt", "1 ədəd", 55, "Hörmə.", { groups: [isSize("belkin-240", "Uzunluq və rəng", [["3 m, qara", 0], ["2 m, ağ", -6]])] }],
      ["belkin-lightning", "Belkin USB-C – Lightning kabel", "1 m", 39, "iPhone üçün.", { groups: [isColor("belkin-lightning", "Qara", "Ağ")] }],
      ["belkin-lightning-horme", "Belkin hörmə USB-C – Lightning kabel", "2 m", 49, "Ağ, iPhone üçün."],
      ["belkin-usb4", "Belkin USB4 kabel, 240 Vt", "2 m", 89, "20 Gbit/s."],
      ["belkin-ekran", "Belkin USB-C ekran kabeli", "1 ədəd", 59, "Ekranı qoşmaq üçün."],
      ["canyon-usb4", "Canyon USB4 kabel", "1 ədəd", 39, "USB-C – USB-C.", { groups: [isSize("canyon-usb4", "Uzunluq", [["1 m", 0], ["2 m", 14]])] }],
      ["onwire", "Canyon OnWire maqnitli kabel", "1 m", 25, "60 Vt, hörmə."],
      ["hdmi", "Satechi HDMI kabel, 8K", "2 m", 69, "Hörmə.", { was: 79 }],
    ],
    "Hab və adapter": [
      ["onthego-5", "Satechi OntheGo 5-i 1-də", "1 ədəd", 169, "Kabeli içinə yığılır.", { groups: [isColor("onthego-5", "Gümüşü", "Çəhrayı", "Göy")] }],
      ["onthego-7", "Satechi OntheGo 7-si 1-də", "1 ədəd", 229, "Kabeli içinə yığılır."],
      ["snap-hub", "Satechi Snap Hub", "1 ədəd", 159, "MacBook üçün.", { groups: [isColor("snap-hub", "Yaşıl", "Çəhrayı", "Gümüşü")] }],
      ["pro-hub", "Satechi Pro Hub Slim", "1 ədəd", 219, "MacBook üçün.", { groups: [isColor("pro-hub", "Gecə mavisi", "Boz")] }],
      ["satechi-mx", "Satechi Multiport MX", "1 ədəd", 349, "USB-C."],
      ["satechi-8k", "Satechi MultiPort 8K", "1 ədəd", 289, "Ethernet girişli."],
      ["satechi-7", "Satechi Slim 7-si 1-də", "1 ədəd", 199, "Ethernet girişli.", { was: 229, groups: [isColor("satechi-7", "Boz", "Gümüşü")] }],
      ["satechi-4", "Satechi Slim 4-ü 1-də", "4K", 129, "USB-C, gümüşü."],
      ["stand-hub", "Satechi qatlanan altlıq-hab", "1 ədəd", 249, "Planşet üçün."],
      ["xr-hub", "Satechi Mobile XR Hub", "1 ədəd", 179, "USB-C.", { groups: [isSize("xr-hub", "Giriş", [["Audio", 0], ["microSD", 0]])] }],
      ["belkin-7", "Belkin USB-C hab, 7-si 1-də", "1 ədəd", 189, "Alüminium."],
      ["ds-14", "Canyon DS-14, 8-i 1-də", "4K", 109, "USB-C hab."],
      ["ds-13", "Canyon DS-13, 7-si 1-də", "4K", 95, "Şəffaf gövdə."],
      ["ds-18", "Canyon DS-18, 5-i 1-də", "1 ədəd", 59, "USB-C hab."],
      ["ds-3", "Canyon DS-3, 3-ü 1-də", "1 ədəd", 49, "USB-C hab."],
      ["ds-02", "Canyon DS-02, 4-ü 1-də", "1 ədəd", 35, "USB-A və USB-C."],
      ["apple-av", "Apple USB-C AV adapteri", "1 ədəd", 179, "Ekrana qoşmaq üçün."],
      ["apple-lightning-av", "Apple Lightning AV adapteri", "1 ədəd", 149, "Ekrana qoşmaq üçün."],
      ["satechi-ac", "Satechi USB-A – USB-C keçid", "1 ədəd", 25, "Boz."],
      ["satechi-ca", "Satechi USB-C – USB 3.0 keçid", "1 ədəd", 35, "Kabelli."],
    ],
    "Aksesuar": [
      ["earpods", "Apple EarPods (USB-C)", "1 cüt", 59, "Simli qulaqlıq."],
      ["saundbar", "Saundbar", "1 ədəd", 899, "Televizor üçün, qara."],
      ["milanese", "Decoded metal qayış", "1 ədəd", 119, "Apple Watch üçün."],
      ["sleeve", "Tucano One noutbuk çantası", "13 düym", 79, "MacBook üçün.", { was: 95, groups: [isColor("sleeve", "Sarı", "Göy")] }],
      ["care-slim", "CARE Slim iPhone qabı", "1 ədəd", 59, "Şəffaf, maqnitli."],
      ["suse", "iLera DeLuxe qoruyucu şüşə", "1 ədəd", 69, "iPhone üçün."],
      ["boomtag", "Boompods Boomtag", "4 ədəd", 129, "Əşyanı tapmaq üçün nişan."],
      ["bilek", "Apple bilək qayışı", "1 ədəd", 79, "Telefon üçün.", { groups: [isColor("bilek", "Qara", "Tünd qırmızı")] }],
    ],
  },
  ikea: {
    "Mebel və işıq": [
      ["billy", "BILLY kitab rəfi", "80×202 sm", 149, "Ağcaqayın rəngində."],
      ["poanq", "POÄNG kreslo", "1 ədəd", 219, "Tünd çərçivə, bej üzlük.", { was: 249 }],
      ["lampa-masa", "Masa lampası", "1 ədəd", 49, "Hündürlüyü dəyişir."],
      ["xalca", "Xalça", "160×230 sm", 129, "Zolaqlı."],
    ],
    "Mətbəx": [
      ["tava", "Tava", "28 sm", 39, "Paslanmayan polad."],
      ["bicaq", "Bıçaq dəsti", "8 ədəd", 69, "Paslanmayan polad."],
      ["taxta", "Doğrama taxtası", "1 ədəd", 25, "Palıd."],
      ["cengel", "Qaşıq-çəngəl dəsti", "4 ədəd", 19, "Bir nəfərlik."],
      ["fincan", "Fincan", "300 ml", 4.5, "Keramika."],
    ],
    "Yataq və dekor": [
      ["yastiq", "Yastıq", "50×70 sm", 24, "Orta sərtlik."],
      ["desmal", "Dəsmal dəsti", "5 ədəd", 45, "Pambıq.", { was: 55 }],
      ["sam", "Şam", "1 ədəd", 5.9, "Ətirsiz."],
    ],
  },
  decathlon: {
    "Velosiped və fitnes": [
      ["velosiped", "Elektrik velosipedi", "28 düym", 1990, "Şəhər üçün, baqajlı."],
      ["debilqe", "Velosiped dəbilqəsi", "M", 55, "Nizamlanan.", { was: 69 }],
      ["hantel", "Hantel dəsti", "2 × 10 kq", 95, "Çəkisi dəyişir."],
      ["girya", "Girya", "16 kq", 75, "Çuqun."],
    ],
    "Top və raketka": [
      ["basketbol", "Basketbol topu", "7 ölçü", 39, "Zal və küçə üçün."],
      ["voleybol", "Voleybol topu", "5 ölçü", 45, "Çimərlik üçün."],
      ["raketka", "Stolüstü tennis raketkası", "1 ədəd", 25, "Hər iki üzü örtüklü."],
      ["tennis", "Tennis topu", "3 ədəd", 12, "Bütün örtüklər üçün."],
      ["badminton", "Badminton volanı", "4 ədəd", 14, "Lələkli."],
    ],
    "Gəzinti": [
      ["canta", "Gəzinti çantası", "30 l", 79, "Belə dəstəkli.", { was: 95 }],
      ["su-qabi", "Su qabı", "1 l", 15, "Üç rəngdə."],
      ["termos", "Termos", "500 ml", 29, "12 saat isti saxlayır."],
    ],
  },
  adidas: {
    Krossovka: [
      ["samba", "Samba OG", "1 cüt", 239, "Dəri üz.", { groups: [shoe] }],
      ["superstar", "Superstar", "1 cüt", 219, "Ağ, üç qara zolaq.", { was: 259, groups: [shoe] }],
      ["stan", "Stan Smith", "1 cüt", 209, "Ağ, yaşıl dabanlı.", { groups: [shoe] }],
    ],
    Top: [
      ["futbol-top", "Telstar 18", "5 ölçü", 95, "Futbol topu."],
      ["futbol2", "Trionda", "5 ölçü", 119, "Futbol topu."],
    ],
  },
  oyuncaq: {
    "Kiçiklər üçün": [
      ["ayi", "Yumşaq ayı", "35 sm", 32, "Klassik."],
      ["kubik", "Taxta kubiklər", "20 ədəd", 24, "1 yaşdan.", { was: 29 }],
      ["masin", "Maşın dəsti", "8 ədəd", 19, "Metal, 3 yaşdan."],
      ["yoyo", "Yo-yo", "1 ədəd", 6, "Taxta."],
    ],
    "Oyun və tapmaca": [
      ["rubik", "Kubik-rubik", "3×3", 15, "Sürətli fırlanır."],
      ["pazl", "Pazl", "1000 parça", 22, "8 yaşdan."],
      ["sahmat", "Şahmat", "1 dəst", 45, "Taxta lövhə."],
      ["qatar", "Qatar modeli", "1 dəst", 129, "Lokomotiv və relslər.", { was: 149 }],
    ],
  },
  pence: {
    "İt": [
      ["it-yemi", "Quru it yemi", "3 kq", 32, "Toyuqlu.", { was: 38 }],
      ["it-biskvit", "İt biskviti", "400 q", 8.5, "Sümük formasında."],
      ["qayis", "Gəzinti qayışı", "2 m", 18, "Neylon."],
    ],
    "Pişik": [
      ["pisik-yemi", "Quru pişik yemi", "2 kq", 28, "Balıqlı."],
      ["pisik-qumu", "Pişik qumu", "5 l", 12, "Toz vermir."],
      ["pisik-agaci", "Cırmaqlama ağacı", "150 sm", 119, "Yuvalı."],
    ],
    "Quş və balıq": [
      ["qus-yemi", "Quş yemi", "1 kq", 6.5, "Günəbaxan və balqabaq tumu."],
      ["akvarium", "Akvarium", "60 l", 165, "Filtr və işıqla."],
    ],
  },
  vereq: {
    Kitab: [
      ["novella", "Hekayələr toplusu", "yumşaq cild", 12, "240 səhifə."],
      ["komiks", "Komiks", "1 ədəd", 9.5, "Uşaqlar üçün.", { was: 12 }],
      ["lugat", "Lüğət", "1 ədəd", 24, "Dili sifariş qeydində yazın."],
    ],
    "Dəftərxana": [
      ["defter", "Dəftər", "3 ədəd", 8.5, "Xətsiz, üç ölçüdə."],
      ["qelem", "Karandaş", "HB, 2 ədəd", 1.6, "Pozanlı."],
      ["diyircekli", "Diyircəkli qələm", "göy", 0.8, "0,7 mm."],
      ["rengli-qelem", "Rəngli karandaş", "12 rəng", 7.9, "Yumşaq."],
      ["rengli-mum", "Mum karandaş", "12 rəng", 5.5, "3 yaşdan."],
      ["pozan", "Pozan", "2 ədəd", 1.2, "Yumşaq."],
      ["yapisqan", "Yapışqan", "1 ədəd", 2.4, "Quru."],
      ["qayci", "Qayçı", "18 sm", 6.5, "Paslanmayan polad."],
      ["kalkulyator", "Kalkulyator", "12 rəqəm", 22, "Günəş batareyalı."],
      ["qlobus", "Qlobus", "25 sm", 49, "Fırlanan."],
    ],
  },
  "pizza-evi": {
    Pizza: [
      ["marqarita", "Marqarita", "25 sm", 9, "Pomidor sousu, mozzarella, təzə reyhan.", { groups: [pizzaSize, pizzaExtra] }],
      ["pepperoni", "Pepperoni", "25 sm", 11.5, "Mal ətindən pepperoni, mozzarella, pomidor sousu.", { was: 13.5, groups: [pizzaSize, pizzaExtra] }],
      ["pendirli-pizza", "Dörd pendirli", "25 sm", 13, "Mozzarella, çedar, parmezan və göy pendir.", { groups: [pizzaSize, pizzaExtra] }],
      ["gobelekli-pizza", "Kaprizoza", "25 sm", 12.5, "Hinduşka, göbələk, ənginar, qara zeytun.", { groups: [pizzaSize, pizzaExtra] }],
      ["terevezli-pizza", "Qarışıq", "25 sm", 12, "Kolbasa, bolqar bibəri, zeytun, göbələk.", { groups: [pizzaSize, pizzaExtra] }],
    ],
    "Yanında": [
      ["lazanya", "Lazanya", "350 q", 10.5, "Mal əti qiyməsi, beşamel, parmezan."],
      ["sarimsaqli", "Sarımsaqlı çörək", "4 dilim", 4.5, "Kərə yağı, sarımsaq, cəfəri."],
      ["sezar", "Sezar salatı", "280 q", 8.5, "Kahı, parmezan, suxarı, Sezar sousu."],
    ],
    "İçki": [
      ["limonad", "Ev limonadı", "400 ml", 3.5, "Limon, nanə, az şəkər."],
      ["su", "Su", "500 ml", 1, "Qazsız."],
    ],
  },
  burgerxana: {
    Burger: [
      ["burger", "Klassik burger", "320 q", 9, "Mal əti kotleti, pomidor, kahı, qızardılmış soğan.", { groups: [burgerSet, burgerExtra] }],
      ["cizburger", "Çizburger", "290 q", 8, "Mal əti kotleti, çedar, turşu xiyar.", { was: 9.5, groups: [burgerSet, burgerExtra] }],
      ["toyuq-burger", "Toyuqlu sendviç", "300 q", 7.5, "Toyuq filesi, kahı, mayonez, taxıllı çörək."],
      ["klab", "Klab sendviç", "340 q", 9.5, "Hinduşka, yumurta, pomidor, üç qat tost."],
    ],
    "Yanında": [
      ["fri", "Kartof fri", "180 q", 4, "Dəniz duzu ilə.", { groups: [sauce] }],
      ["sogan-halqa", "Soğan halqaları", "10 ədəd", 4.5, "Xırtıldayan qabıqda.", { groups: [sauce] }],
    ],
    "İçki": [
      ["kokteyl", "Çiyələkli kokteyl", "400 ml", 6, "Dondurma, süd, çiyələk."],
      ["limonad", "Ev limonadı", "400 ml", 3.5, "Limon, nanə, az şəkər."],
    ],
  },
  xirt: {
    Toyuq: [
      ["qanad", "Acı qanadlar", "6 ədəd", 8, "Acılı sousda qanad, yanında qatıq sousu.", { groups: [wings, heat] }],
      ["naggets", "Naggets", "9 ədəd", 7, "Toyuq filesi, xırtıldayan qabıq.", { groups: [sauce] }],
      ["strips", "Toyuq stripsləri", "5 ədəd", 8.5, "Bütöv file zolaqları.", { was: 10, groups: [sauce, heat] }],
      ["toyuq-file", "Xırt vedrə", "8 tikə", 16, "İki-üç nəfərlik: bud, qanad, döş.", { groups: [sauce, heat] }],
      ["toyuq-qril", "Qril toyuq budu", "400 q", 11, "Manqal sousunda, közdə bişir."],
    ],
    "Yanında": [
      ["fri", "Kartof fri", "180 q", 3.8, "Dəniz duzu ilə.", { groups: [sauce] }],
      ["kolslo", "Kolslo", "150 q", 3, "Kələm, kök, yüngül mayonez."],
      ["kartof-pure", "Kartof püresi", "200 q", 3.5, "Kərə yağı və süd ilə."],
    ],
    "İçki": [["su", "Su", "500 ml", 1, "Qazsız."]],
  },
  ocaq: {
    "İsti yeməklər": [
      ["plov", "Şah meyvəli plov", "450 q", 14, "Zəfəranlı düyü, quzu əti, kişmiş, ərik qurusu."],
      ["sarma", "Yarpaq dolması", "12 ədəd", 11, "Quzu əti və düyü tənək yarpağında, sarımsaqlı qatıqla."],
      ["dolma", "Üç bacı dolması", "3 ədəd", 12, "Badımcan, bibər və pomidor, içi mal ətindən."],
      ["kofte", "Küftə", "2 ədəd", 10.5, "İri ət kürələri, pomidorlu suda."],
      ["piti", "Piti", "400 ml", 9.5, "Saxsı qabda quzu əti, noxud, şabalıd.", { out: true }],
    ],
    Kabab: [
      ["lule", "Lülə kabab", "2 şiş", 12, "Quzu qiyməsi, quyruq, soğan.", { groups: [kabab] }],
      ["tike", "Tikə kabab", "2 şiş", 15, "Quzu əti, közdə.", { was: 17, groups: [kabab] }],
    ],
    "Xəmir və şorba": [
      ["qutab", "Göyərtili və ətli qutab", "4 ədəd", 6, "İki göyərtili, iki ətli. Üstünə sumaq."],
      ["dovga", "Dovğa", "300 ml", 4, "Qatıq, göyərti, noxud. Soyuq gəlir."],
      ["mercimek", "Mərci şorbası", "300 ml", 4.5, "Qırmızı mərci, kərə yağı, limon."],
      ["coban", "Çoban salatı", "250 q", 5, "Pomidor, xiyar, soğan, nanə."],
    ],
    "Şirniyyat və içki": [
      ["paxlava", "Paxlava", "4 ədəd", 7, "Püstə və bal ilə."],
      ["sekerbura", "Şəkərbura", "3 ədəd", 5.5, "İçi fındıq və hil."],
      ["cay2", "Armudu çay", "1 stəkan", 1.5, "Qara çay, limon ayrıca."],
      ["kompot", "Ərik kompotu", "1 l", 4, "Evdə bağlanmış."],
    ],
  },
  doner: {
    "Lavaşda": [
      ["durum", "Toyuq dürüm", "320 q", 5.5, "Toyuq dönəri, pomidor, turşu, lavaş.", { groups: [heat, sauce] }],
      ["falafel", "Falafel", "8 ədəd", 6, "Noxud köftəsi, tahin sousu. Ətsiz."],
    ],
    "Boşqabda": [
      ["lule2", "Adana kababı", "300 q", 12, "Acılı quzu qiyməsi, közlənmiş pomidor, lavaş.", { groups: [heat] }],
      ["sis-toyuq", "Şiş toyuq", "300 q", 10, "Marinadlı toyuq filesi, düyü, tərəvəz.", { was: 11.5, groups: [heat] }],
      ["manti", "Mantı", "300 q", 8.5, "Ətli xəmir, qatıq və pomidor sousu."],
      ["gozleme", "Gözləmə", "2 ədəd", 5, "İçi pendir və ispanaq."],
    ],
    "Yanında": [
      ["hummus", "Humus", "200 q", 5, "Noxud, tahin, zeytun yağı."],
      ["mercimek", "Mərci şorbası", "300 ml", 4, "Qırmızı mərci, limon."],
      ["ayran", "Ayran", "300 ml", 1.8, "Köpüklü, soyuq."],
    ],
  },
  susi: {
    Roll: [
      ["filadelfiya", "Filadelfiya", "8 ədəd", 14, "Qızılbalıq, krem pendir, xiyar."],
      ["kaliforniya", "Kaliforniya", "8 ədəd", 12, "Krab, avokado, tobiko kürüsü.", { was: 14 }],
      ["sushi-set", "Böyük dəst", "42 ədəd", 48, "Roll, nigiri və saşimi. Üç-dörd nəfərlik."],
      ["qizilbaliq", "Qızılbalıq saşimi", "150 q", 18, "Çiy qızılbalıq dilimləri, vasabi, zəncəfil."],
    ],
    "İsti": [
      ["ramen", "Şoyu ramen", "500 ml", 13, "Əriştə, mal əti, yumurta, soya bulyonu.", { groups: [heat] }],
      ["tempura", "Krevet tempura", "6 ədəd", 15, "Yüngül xəmirdə krevet və tərəvəz."],
      ["gyoza", "Gyoza", "10 ədəd", 9, "Buxarda bişmiş, içi toyuq."],
      ["miso", "Miso şorbası", "250 ml", 5, "Tofu, vakame yosunu."],
      ["edamame", "Edamame", "200 q", 6, "Buxarda yaşıl soya, iri duz."],
    ],
  },
  kakao: {
    Kofe: [
      ["espresso", "Espresso", "40 ml", 2.5, "Tünd qovurma."],
      ["kapucino", "Kapuçino", "250 ml", 4.5, "Espresso, süd köpüyü, kakao.", { groups: [cup, milk] }],
      ["latte", "Latte", "250 ml", 4.8, "Espresso, isti süd.", { groups: [cup, milk] }],
      ["isti-sokolad", "İsti şokolad", "250 ml", 5.5, "Marşmellou ilə.", { groups: [cup, milk] }],
      ["portagal-suyu", "Portağal şirəsi", "300 ml", 5, "Sifarişdən sonra sıxılır."],
      ["sokoladli-kokteyl", "Şokoladlı kokteyl", "400 ml", 6, "Soyuq şokoladlı süd, çalınmış qaymaq."],
    ],
    "Səhər yeməyi": [
      ["omlet", "Omlet", "250 q", 6, "Üç yumurta, kərə yağı."],
      ["yumurta", "Qayğanaq", "2 yumurta", 4, "Tavada, yanında çörək."],
      ["avokado", "Avokadolu tost", "2 dilim", 8, "Çovdar çörəyi, avokado, limon."],
      ["pankeyk", "Pankeyk", "5 ədəd", 7, "Qoz və ağcaqayın siropu ilə.", { was: 8.5 }],
      ["kruassan", "Kruassan", "1 ədəd", 3, "Kərə yağlı."],
    ],
    Desert: [
      ["cizkeyk", "Çizkeyk", "1 dilim", 6.5, "Üstündə təzə giləmeyvə."],
      ["tiramisu", "Tiramisu", "1 dilim", 6.5, "Maskarpone, espresso, kakao."],
      ["brauni", "Brauni", "1 ədəd", 4.5, "Tünd şokolad, içi yumşaq."],
      ["makaron-sirniyyat", "Vanilli makaron", "3 ədəd", 6, "Badam unu, vanil kremi.", { out: true }],
    ],
  },
  market: shelf(1),
  goyerti: {
    "Tərəvəz": [
      ["pomidor", "Pomidor", "1 kq", 2.9, "Budaqda.", { was: 3.4 }],
      ["xiyar", "Xiyar", "1 kq", 2.4, "Kiçik, xırtıldayan."],
      ["kartof", "Kartof", "1 kq", 1, "Qırmızı qabıqlı."],
      ["kok", "Kök", "1 dəstə", 1.5, "Yarpağı ilə."],
      ["kelem", "Savoy kələmi", "1 ədəd", 2.2, "Dolma və salat üçün."],
      ["balqabaq", "Yunan qabağı", "1 kq", 2.1, "Nazik qabıqlı."],
      ["badimcan", "Badımcan", "1 kq", 2.3, "Toxumu az."],
      ["brokoli", "Brokoli", "500 q", 3.4, "Təzə."],
      ["biber", "Acı bibər", "200 q", 1.4, "Qırmızı və sarı."],
    ],
    "Göyərti": [
      ["reyhan", "Yaşıl reyhan", "1 dəstə", 0.6, "Səhər yığılır."],
      ["gem-sogan", "Göy soğan", "1 dəstə", 0.5, "Səhər yığılır."],
    ],
    "Meyvə": [
      ["armud", "Armud", "1 kq", 3.3, "Sulu."],
      ["nar", "Nar", "1 kq", 3.8, "Göyçay."],
      ["qreypfrut", "Qreypfrut", "1 kq", 3.5, "Qırmızı ləpəli."],
      ["uzum", "Üzüm", "1 kq", 4.2, "Ağ və qara."],
      ["ciyelek", "Çiyələk", "500 q", 6.5, "İstixana.", { out: true }],
    ],
  },
  pendir: {
    Pendir: [
      ["mozzarella", "Mozzarella", "250 q", 5.9, "Duzlu suda, yumşaq."],
      ["mocarella-top", "Burrata", "200 q", 8.5, "İçi qaymaqlı."],
      ["feta", "Feta", "200 q", 4.8, "Qoyun südündən.", { was: 5.6 }],
      ["cedar", "Çedar", "200 q", 5.4, "Dörd ay yetişib."],
      ["brinza", "Bri", "150 q", 7.2, "Ağ qabıqlı, yumşaq."],
      ["parmezan", "Parmezan", "150 q", 9.8, "24 ay yetişib."],
      ["qoyun-pendiri", "Qauda", "250 q", 6.4, "Bütöv başdan kəsilir."],
    ],
    "Yanına": [
      ["kere", "Kərə yağı", "200 q", 5, "Duzsuz."],
      ["bal", "Bal", "500 q", 12.5, "Çöl çiçəkləri."],
      ["qoz", "Qoz", "250 q", 5.2, "Qabıqlı."],
      ["puste", "Püstə", "200 q", 7.9, "Duzlu, qovrulmuş."],
    ],
  },
  sirniyyat: {
    "Tort və xəmir": [
      ["tort", "Şokoladlı tort", "1 kq", 24, "8–10 nəfərlik."],
      ["cizkeyk", "Çizkeyk", "1 dilim", 6, "Üstündə təzə giləmeyvə."],
      ["ekler", "Ekler", "2 ədəd", 4.8, "Şokolad və vanil.", { was: 5.6 }],
      ["kapkeyk", "Kapkeyk", "2 ədəd", 5, "Çiyələk və şokolad kremi."],
      ["donat", "Donat", "1 ədəd", 2.5, "Şəkər qlazurlu."],
      ["paxlava", "Püstəli paxlava", "500 q", 13, "Bal şirəsində."],
    ],
    "Şokolad və dondurma": [
      ["sokolad2", "Südlü şokolad", "100 q", 3.2, "Kakao 35%."],
      ["pecenye", "Şokoladlı peçenye", "200 q", 3.4, "Şokolad damlaları ilə."],
      ["dondurma", "Vanilli dondurma", "2 kürə", 3.5, "Vafli qabda."],
    ],
  },
  gul: {
    Buket: [
      ["qizilgul2", "Qırmızı qızılgül", "7 ədəd", 25, "Uzun saplaqlı.", { groups: [stems, card] }],
      ["qizilgul", "Çay qızılgülü", "7 ədəd", 27, "Sarı-çəhrayı.", { was: 32, groups: [stems, card] }],
      ["lale", "Lalə", "7 ədəd", 21, "Narıncı.", { groups: [stems, card] }],
      ["gunebaxan", "Günəbaxan", "7 ədəd", 24, "İri başlı.", { groups: [stems, card] }],
      ["liliya", "Ağ zanbaq", "7 ədəd", 35, "Ətirli.", { groups: [stems, card] }],
      ["qerenfil", "Qərənfil", "7 ədəd", 20, "Qırmızı.", { groups: [stems, card] }],
    ],
    "Dibçəkdə": [
      ["orxideya", "Orxideya", "1 dibçək", 32, "Ağ."],
      ["krizantem", "Xrizantem", "1 dibçək", 22, "Çəhrayı."],
    ],
  },
};

