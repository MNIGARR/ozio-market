export type ParticleKind = "petal" | "saffron" | "vine" | "ember" | "sugar";

export type Dish = {
  id: string;
  name: string;
  time: string;
  place: string;
  text: string;
  /** Manatla. Nümunə qiymətlərdir, öz qiymətlərinizlə əvəz edin. */
  price: number;
  sky: string;
  glow: string;
  ink: string;
  ground: string;
  accent: string;
  onAccent: string;
  particles: ParticleKind;
};

export const dishes: Dish[] = [
  {
    id: "qutab",
    name: "Qutab",
    time: "08:00",
    place: "Lahıc dağları, səhər",
    text: "Nazik xəmir, içi dolu göyərti, üstündə ərimiş kərə yağı. Sacdan düşən kimi sumaqla yeyilir.",
    price: 6,
    sky: "linear-gradient(#8fcdd6, #cfe7dc 48%, #fdf0d3 78%)",
    glow: "rgba(255, 250, 226, .95)",
    ink: "#0c3a30",
    ground: "#0d3b2a",
    accent: "#d5321f",
    onAccent: "#ffffff",
    particles: "petal",
  },
  {
    id: "plov",
    name: "Plov",
    time: "13:00",
    place: "Şirvan düzü, günorta",
    text: "Zəfəranlı düyü, quzu əti, ərik qurusu və şabalıd. Kənarına qazandan qopan xırtıldayan qazmaq düzülür.",
    price: 14,
    sky: "linear-gradient(#f2a01f, #f9c45c 50%, #ffedbd 80%)",
    glow: "rgba(255, 246, 200, .95)",
    ink: "#4a2004",
    ground: "#421e05",
    accent: "#0f6a78",
    onAccent: "#ffffff",
    particles: "saffron",
  },
  {
    id: "dolma",
    name: "Dolma",
    time: "17:30",
    place: "Şamaxı üzümlükləri, axşamüstü",
    text: "Quzu əti və düyü tənək yarpağına bükülür, ağır odda bişir. Yanında sarımsaqlı qatıq.",
    price: 11,
    sky: "linear-gradient(#b9759c, #e79a94 50%, #ffd2a6 80%)",
    glow: "rgba(255, 226, 196, .9)",
    ink: "#3a1030",
    ground: "#22101f",
    accent: "#5a1a48",
    onAccent: "#ffffff",
    particles: "vine",
  },
  {
    id: "kabab",
    name: "Tikə kabab",
    time: "20:30",
    place: "Yanardağ, qaranlıq düşəndə",
    text: "Quyruqlu quzu tikələri közün üstündə. Pomidor və bibər də eyni manqalda qızarır, soğan çiy qalır.",
    price: 16,
    sky: "linear-gradient(#170a13, #4c1a1a 52%, #b8461a 84%)",
    glow: "rgba(255, 120, 34, .6)",
    ink: "#ffe9d2",
    ground: "#120609",
    accent: "#ff8a24",
    onAccent: "#2a0d04",
    particles: "ember",
  },
  {
    id: "paxlava",
    name: "Paxlava",
    time: "23:00",
    place: "Xəzər sahili, Bakı gecəsi",
    text: "Qoz, hil və bal şərbəti. Günün son stəkan çayı ilə birlikdə gəlir.",
    price: 7,
    sky: "linear-gradient(#060f2a, #15305f 55%, #3d6ea6 86%)",
    glow: "rgba(190, 218, 255, .5)",
    ink: "#eaf2ff",
    ground: "#0b1730",
    accent: "#f0b13f",
    onAccent: "#241503",
    particles: "sugar",
  },
];

export type DishSet = { id: string; name: string; text: string; items: string[]; price: number };

/** Dəstlər: qiymət ayrı-ayrı almaqdan ucuzdur. Nümunə qiymətlərdir. */
export const sets: DishSet[] = [
  { id: "set-nahar", name: "Uzun nahar", text: "Qutabla başlayır, plovla davam edir, dolma ilə bitir.", items: ["qutab", "plov", "dolma"], price: 27 },
  { id: "set-manqal", name: "Manqal axşamı", text: "Köz sönənə qədər: qutab, tikə kabab və çayla paxlava.", items: ["qutab", "kabab", "paxlava"], price: 25 },
  { id: "set-gun", name: "Bütöv gün", text: "Səhər səkkizdən gecə on birə qədər beş yeməyin hamısı.", items: ["qutab", "plov", "dolma", "kabab", "paxlava"], price: 45 },
];

export const fullPrice = (set: DishSet) => set.items.reduce((n, id) => n + dishes.find((d) => d.id === id)!.price, 0);
/** Səbətə düşə bilən hər şey. */
export const catalog = [...dishes, ...sets].map(({ id, name, price }) => ({ id, name, price }));
