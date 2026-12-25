export type Product = {
  id: string;
  name: string;
  /** Seçim zolağında görünən qısa ad */
  short: string;
  text: string;
  /** Manatla. Nümunə qiymətlərdir, öz qiymətlərinizlə əvəz edin. */
  price: number;
  bg: string;
  light: string;
  ink: string;
};

export const products: Product[] = [
  { id: "pizza", name: "Pizza", short: "Pizza", price: 12, text: "Pomidor, reyhan və dilimdən ayrılmaq istəməyən ərimiş pendir.", bg: "#b9151b", light: "#df3a2c", ink: "#fff3df" },
  { id: "burger", name: "Burger", short: "Burger", price: 9, text: "Küncütlü bulka, manqal iyi verən kotlet, ərimiş çedar, pomidor və təzə kahı.", bg: "#f4b50f", light: "#ffd654", ink: "#3b1a04" },
  { id: "naggets", name: "Naggets", short: "Naggets", price: 7, text: "Çölü xırtıldayır, içi yumşaq toyuqdur. Bölüşüb-bölüşməmək sizin işinizdir.", bg: "#ee7411", light: "#ff9d42", ink: "#2d0f02" },
  { id: "fri", name: "Kartof fri", short: "Kartof fri", price: 4, text: "Qızılı, isti, bir az duzlu. Ən dadlıları həmişə qutunun dibində qalır.", bg: "#b8135a", light: "#dd3d7f", ink: "#fff0e6" },
  { id: "kokteyl", name: "Şokoladlı kokteyl", short: "Kokteyl", price: 6, text: "Soyuq şokoladlı süd, çalınmış qaymaq və stəkanın divarından axan şokolad.", bg: "#4d2b1c", light: "#7a4a31", ink: "#ffeedd" },
];
