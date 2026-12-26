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
    ["sprayt", "Sprite", "330 ml", 1.5, "Bankada."],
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
    Burger: [
      ["bigmac", "Big Mac", "1 ədəd", 8.9, "İki kotlet, çedar, kahı, turşu xiyar, xüsusi sous.", { groups: [burgerSet, burgerExtra] }],
      ["quarter", "Quarter Pounder", "1 ədəd", 9.5, "Qalın mal əti kotleti, iki dilim çedar.", { groups: [burgerSet, burgerExtra] }],
      ["mcchicken", "McChicken", "1 ədəd", 6.5, "Toyuq kotleti, kahı, mayonez.", { was: 7.5, groups: [burgerSet] }],
      ["filet", "Filet-O-Fish", "1 ədəd", 7.5, "Balıq filesi, çedar, tartar sousu.", { groups: [burgerSet] }],
      ["cizburger", "Cheeseburger", "1 ədəd", 3.9, "Mal əti kotleti, çedar, turşu xiyar, soğan."],
    ],
    "Yanında": [
      ["mcnuggets", "Chicken McNuggets", "9 ədəd", 7.9, "Sousu seçin.", { groups: [sauce] }],
      ["fri", "Kartof fri", "orta", 3.5, "Duzlu, isti."],
    ],
    "Səhər yeməyi": [["mcmuffin", "Egg McMuffin", "1 ədəd", 5.5, "Yumurta, çedar, hinduşka."]],
    "Desert və içki": [
      ["mcflurry", "McFlurry", "1 ədəd", 4.9, "Dondurma və peçenye qırıntısı."],
      ["alma-piroq", "Alma piroqu", "1 dilim", 2.9, "Darçınlı alma içliyi."],
      ["kola", "Coca-Cola", "330 ml", 2.2, "Soyuq kola."],
      ["kapucino", "Kapuçino", "250 ml", 3.5, "Espresso və süd köpüyü."],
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
    Pizza: [
      ["pepperoni", "Pepperoni", "25 sm", 13.9, "Mal ətindən pepperoni, mozzarella.", { was: 16.9, groups: [pizzaSize, pizzaExtra] }],
      ["terevezli-pizza", "Super Papa's", "25 sm", 15.9, "Pepperoni, göbələk, bibər, soğan, zeytun.", { groups: [pizzaSize, pizzaExtra] }],
      ["havay", "Havay", "25 sm", 14.5, "Hinduşka, ananas, mozzarella.", { groups: [pizzaSize, pizzaExtra] }],
      ["marqarita", "Marqarita", "25 sm", 11.9, "Pomidor sousu, mozzarella, reyhan.", { groups: [pizzaSize, pizzaExtra] }],
    ],
    "Yanında": [
      ["sarimsaqli", "Sarımsaqlı çörək", "4 dilim", 5.5, "Kərə yağı və sarımsaq."],
      ["qanad", "Barbekü qanadları", "6 ədəd", 9.5, "Barbekü sousunda.", { groups: [wings] }],
      ["kola", "Coca-Cola", "1 ədəd", 2.4, "Soyuq kola."],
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
      ["kold-bryu", "Cold Brew", "350 ml", 6.5, "Soyuq suda dəmlənir."],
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
  megastore: shelf(0.95),
  sefa: {
    "İlk yardım": [
      ["plastir", "Plastır", "20 ədəd", 2.4, "Suya davamlı."],
      ["maska", "Tibbi maska", "10 ədəd", 2, "Üç qat.", { was: 2.6 }],
      ["antiseptik", "Əl antiseptiki", "500 ml", 5.9, "70% spirt."],
      ["pambiq", "Pambıq çubuq", "100 ədəd", 1.5, "İki başlı."],
    ],
    "Vitamin və baxım": [
      ["vitamin", "Multivitamin", "60 həb", 14.9, "Qida əlavəsidir, dərman deyil."],
      ["dodaq-balzam", "Dodaq balzamı", "1 ədəd", 3.5, "Arı mumu ilə."],
      ["dis-mecunu", "Diş məcunu", "75 ml", 3.9, "Ftoridli."],
      ["dis", "Diş fırçası", "1 ədəd", 2.4, "Orta sərtlik."],
      ["bez", "Uşaq bezi", "44 ədəd", 18.9, "4–9 kq."],
    ],
  },
  watsons: {
    "Üz və bədən": [
      ["krem", "Nəmləndirici krem", "200 ml", 12.9, "Quru dəri üçün.", { was: 15.9 }],
      ["losyon", "Bədən losyonu dəsti", "4 ədəd", 16.5, "Səyahət ölçüsündə."],
      ["pambiq2", "Pambıq disk", "80 ədəd", 2.2, "Yumşaq."],
      ["dodaq-balzam", "Dodaq balzamı", "1 ədəd", 3.9, "Arı mumu ilə."],
    ],
    Gigiyena: [
      ["deodorant", "Deodorant", "150 ml", 6.9, "Sprey."],
      ["vanna-duzu", "Vanna duzu", "400 q", 7.5, "Kəklikotu ilə."],
      ["dis-mecunu", "Diş məcunu", "75 ml", 4.2, "Ftoridli."],
      ["antiseptik", "Əl antiseptiki", "500 ml", 5.9, "70% spirt."],
    ],
  },
  sephora: {
    Makiyaj: [
      ["tus", "Kirpik tuşu", "10 ml", 38, "Həcm verən."],
      ["kolge", "Göz kölgəsi palitrası", "88 rəng", 65, "Mat və parıltılı.", { was: 79 }],
      ["pudra", "Səpələnən pudra", "15 q", 42, "Üç tonda.", { groups: [tone] }],
      ["tonal", "Tonal krem", "30 ml", 55, "Yüngül örtük.", { groups: [tone] }],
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
      ["efir-yag", "Lavanda efir yağı", "10 ml", 35, "Saf yağ."],
    ],
  },
  samsung: {
    Telefon: [
      ["s24", "Galaxy S24", "256 GB", 1799, "6,2 düym ekran.", { was: 1999 }],
      ["flip", "Galaxy Z Flip5", "256 GB", 1899, "Qatlanan ekran."],
      ["galaxy-a", "Galaxy A52", "128 GB", 649, "6,5 düym ekran."],
    ],
    Aksesuar: [
      ["galaxy-watch", "Galaxy Watch4", "40 mm", 399, "Nəbz, yuxu, idman.", { was: 469 }],
      ["galaxy-buds", "Galaxy Buds", "1 cüt", 219, "Simsiz qulaqlıq."],
      ["galaxy-tab", "Galaxy Tab S7", "128 GB", 1099, "11 düym planşet."],
    ],
  },
  xiaomi: {
    Telefon: [
      ["xiaomi13", "Xiaomi 13", "256 GB", 1399, "6,36 düym ekran."],
      ["redmi", "Redmi Note 10", "128 GB", 429, "6,43 düym ekran.", { was: 499 }],
    ],
    "Ağıllı cihazlar": [
      ["mi-band", "Mi Smart Band 5", "1 ədəd", 69, "Addım, nəbz, yuxu."],
      ["skuter", "Elektrik skuteri", "1 ədəd", 849, "25 km/saat, 30 km yol."],
      ["lampa", "Ağıllı LED lampa", "E27", 24, "İşığı telefondan idarə olunur."],
    ],
  },
  texno: {
    "Səs və oyun": [
      ["qulaqliq", "Studiya qulaqlığı", "1 ədəd", 189, "Simli, böyük yastıqlı."],
      ["airpods", "Simsiz qulaqlıq", "1 cüt", 349, "Şarj qutusu ilə.", { was: 399 }],
      ["dinamik", "Simsiz dinamik", "1 ədəd", 159, "Suya davamlı."],
      ["coystik", "Oyun pultu", "1 ədəd", 59, "Simli."],
    ],
    "Kompüter üçün": [
      ["sican", "Siçan", "1 ədəd", 19, "Simli."],
      ["klaviatura", "Klaviatura", "1 ədəd", 45, "Tam ölçülü."],
      ["kamera", "Veb-kamera", "Full HD", 129, "Mikrofonlu."],
      ["flesh", "USB yaddaş", "64 GB", 17, "USB 3.0.", { was: 22 }],
      ["ruter", "Wi-Fi ruter", "1 ədəd", 79, "Antenalı."],
    ],
    "Gündəlik": [
      ["kabel", "USB-C kabel", "1 m", 12, "Sürətli şarj üçün."],
      ["batareya", "AA batareya", "2 ədəd", 4.5, "Alkalin."],
      ["lampa", "LED lampa", "E27, 9 Vt", 4.9, "İsti işıq."],
      ["fen", "Fen", "2000 Vt", 69, "İki sürət."],
    ],
  },
  ikea: {
    "Mebel və işıq": [
      ["billy", "BILLY kitab rəfi", "80×202 sm", 149, "Ağcaqayın rəngində."],
      ["poanq", "POÄNG kreslo", "1 ədəd", 219, "Ayaqaltı ilə birlikdə.", { was: 249 }],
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
      ["velosiped", "Şəhər velosipedi", "28 düym", 459, "Baqajlı."],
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
      ["qus-yemi", "Quş yemi", "1 kq", 6.5, "Qarışıq dən."],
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
      ["lale", "Lalə", "7 ədəd", 21, "Qırmızı.", { groups: [stems, card] }],
      ["gunebaxan", "Günəbaxan", "7 ədəd", 24, "İri başlı.", { groups: [stems, card] }],
      ["liliya", "Ağ zanbaq", "7 ədəd", 35, "Ətirli.", { groups: [stems, card] }],
      ["qerenfil", "Qərənfil", "7 ədəd", 20, "Qırmızı.", { groups: [stems, card] }],
    ],
    "Dibçəkdə": [
      ["orxideya", "Orxideya", "1 dibçək", 32, "Ağ-çəhrayı."],
      ["krizantem", "Xrizantem", "1 dibçək", 22, "Sarı."],
    ],
  },
};

