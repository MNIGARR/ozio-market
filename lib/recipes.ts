/** Evdə hazırlamaq üçün OZİO-nun redaksiya reseptləri; restoranların rəsmi reseptləri deyil. */
export type Ingredient = { name: string; amount: number | null; unit: string; product?: string };
export type Recipe = {
  slug: string; title: string; description: string; category: "Milli" | "Əsas yemək" | "Desert" | "İçki" | "Salat";
  minutes: number; servings: number; difficulty: "Asan" | "Orta"; image: string;
  ingredients: Ingredient[]; steps: string[]; tip?: string; venue?: string;
  /** Tarixçəsi yoxlanılmış trend; cari sosial şəbəkə statistikasını ifadə etmir. */
  trend?: { year: number; url: string };
};
const i = (name: string, amount: number | null, unit: string, product?: string): Ingredient => ({ name, amount, unit, product });
const food = (id: string) => `/foods/${id}.webp`;

export const recipes: Recipe[] = [
  {
    slug: "marqarita-pizza", title: "Marqarita pizza", description: "Xırtıldayan kənar, pomidor sousu, ərimiş mozzarella və təzə reyhan.", category: "Əsas yemək", minutes: 75, servings: 2, difficulty: "Orta", image: food("marqarita"), venue: "pizza-evi",
    ingredients: [i("Buğda unu", 250, "q", "market.173"), i("İlıq su", 150, "ml"), i("Quru maya", 4, "q"), i("Zeytun yağı", 1, "x.q."), i("Pomidor sousu", 100, "q"), i("Mozzarella", 150, "q", "pendir.mozzarella"), i("Təzə reyhan", 6, "yarpaq","goyerti.reyhan"), i("Duz", 0.5, "ç.q.")],
    steps: ["Un, maya, su, duz və yağı qarışdır. 8–10 dəqiqə yoğurub üstünü ört və 45 dəqiqə ilıq yerdə saxla.", "Sobanı 230°C-yə qədər əvvəlcədən qızdır. Xəmiri unlu səthdə nazik dairə şəklində aç və soba listinə yerləşdir.", "Pomidor sousunu yay, mozzarella dilimlərini düz və 10–14 dəqiqə, kənarlar qızarana qədər bişir.", "Sobadan çıxan pizzanın üstünə təzə reyhan qoy və dilimlə."],
    tip: "Mozzarellanın artıq suyunu əvvəlcə kağız dəsmalla al ki, xəmir yumşalmasın."
  },
  {
    slug: "goyertili-qutab", title: "Göyərtili qutab", description: "Sac dadında nazik xəmir, ətirli göyərti və sumaq.", category: "Milli", minutes: 45, servings: 4, difficulty: "Asan", image: food("qutab"), venue: "ocaq",
    ingredients: [i("Un", 300, "q", "market.173"), i("Su", 170, "ml"), i("Duz", 0.5, "ç.q."), i("Göy soğan", 1, "dəstə","goyerti.gem-sogan"), i("İspanaq", 150, "q"), i("Keşniş və şüyüd", 100, "q"), i("Kərə yağı", 30, "q","pendir.kere"), i("Sumaq", null, "zövqə görə")],
    steps: ["Un, su və duzdan hamar xəmir yoğur, 20 dəqiqə dincəlt.", "Göyərtini yuyub yaxşı qurula və xırda doğra. Bir az duzla qarışdır.", "Xəmiri 8 kündəyə böl, nazik aç. Göyərtini bir yarısına qoy, digər yarısını üzərinə qatla və kənarlarını sıx.", "Yağsız qızğın tavada hər tərəfini 2–3 dəqiqə bişir. İsti qutabları yağla və sumaqla süfrəyə ver."]
  },
  {
    slug: "cizburger", title: "Evdə çizburger", description: "Şirəli ət kotleti, ərimiş çedar və xırtıldayan tərəvəzlər.", category: "Əsas yemək", minutes: 30, servings: 2, difficulty: "Asan", image: food("cizburger"), venue: "burgerxana",
    ingredients: [i("Mal əti qiyməsi", 320, "q"), i("Burger bulkası", 2, "ədəd", "market.325"), i("Çedar", 2, "dilim", "pendir.cedar"), i("Pomidor", 1, "ədəd", "goyerti.pomidor"), i("Kahı", 4, "yarpaq"), i("Turşu xiyar", 2, "ədəd"), i("Ketçup", 2, "x.q."), i("Duz və istiot", null, "zövqə görə")],
    steps: ["Qiyməni iki bərabər hissəyə böl və bulkadan bir az böyük kotletlər hazırla. Üzərinə duz və istiot səp.", "Qızğın tavada kotletləri hər iki tərəfdən qızart, ortasında temperatur 71°C-yə çatana qədər bişir.", "Son dəqiqədə pendiri kotletlərin üstünə qoy. Bulkaları kəsib iç üzünü tavada qızart.", "Bulkaya ketçup, kahı, kotlet, pomidor və turşu xiyar düz. Üst hissəsini bağlayıb isti servis et."]
  },
  {
    slug: "lahmacun", title: "Lahmacun", description: "İncə xəmirin üzərində ədviyyatlı qiymə, yanında limon və göyərti.", category: "Əsas yemək", minutes: 55, servings: 4, difficulty: "Orta", image: food("lahmacun"), venue: "samfi",
    ingredients: [i("Un", 280, "q", "market.173"), i("Su", 160, "ml"), i("Mal əti qiyməsi", 250, "q"), i("Pomidor", 2, "ədəd","goyerti.pomidor"), i("Soğan", 1, "ədəd"), i("Tomat pastası", 1, "x.q."), i("Şirin bibər", 1, "ədəd"), i("Cəfəri", 0.5, "dəstə"), i("Duz, istiot, pul bibər", null, "zövqə görə")],
    steps: ["Un və suyu duzla yoğur və 15 dəqiqə saxla.", "Pomidor, soğan, bibər və cəfərini xırda doğrayıb qiymə, tomat pastası və ədviyyatla qarışdır.", "Xəmiri dörd hissəyə böl, çox nazik aç və hər birinə içliyi nazik qatla yay.", "230°C qızdırılmış sobada 8–12 dəqiqə bişir; qiymə tam bişməlidir. Limon və göyərti ilə servis et."]
  },
  {
    slug: "xacapuri", title: "Acar üsulu xaçapuri", description: "Qayıq formasında xəmir, ərimiş pendir, yumurta və kərə yağı.", category: "Əsas yemək", minutes: 90, servings: 2, difficulty: "Orta", image: food("xacapuri"), venue: "tiflis",
    ingredients: [i("Un", 300, "q", "market.173"), i("İlıq süd", 180, "ml", "market.268"), i("Quru maya", 5, "q"), i("Mozzarella", 200, "q","pendir.mozzarella"), i("Feta", 100, "q","pendir.feta"), i("Yumurta", 2, "ədəd"), i("Kərə yağı", 20, "q","pendir.kere"), i("Duz", 0.5, "ç.q.")],
    steps: ["Un, süd, maya və duzdan xəmir yoğur, 45–50 dəqiqə mayalanmağa qoy.", "Pendirləri əzib qarışdır. Xəmiri iki oval şəklində aç, kənarlarını içəri büküb qayıq forması ver və pendirlə doldur.", "220°C sobada təxminən 15 dəqiqə, kənarlar qızarana qədər bişir.", "Hər xaçapurinin ortasına bir yumurta qır və sobaya qaytar. Yumurtanın ağı və sarısı bişənədək saxla; kərə yağı ilə isti servis et."]
  },
  {
    slug: "tikka-masala", title: "Toyuqlu tikka masala", description: "Ədviyyatlı, kremli pomidor sousunda yumşaq toyuq.", category: "Əsas yemək", minutes: 45, servings: 3, difficulty: "Orta", image: food("tikka"), venue: "bombey",
    ingredients: [i("Toyuq filesi", 450, "q"), i("Qatıq", 120, "q"), i("Sarımsaq", 2, "diş"), i("Zəncəfil", 1, "ç.q."), i("Garam masala", 2, "ç.q."), i("Pomidor püresi", 300, "q"), i("Qaymaq", 100, "ml"), i("Düyü", 180, "q", "market.201"), i("Bitki yağı", 1, "x.q.")],
    steps: ["Toyuğu tikələrə doğra, qatıq və ədviyyatın yarısı ilə qarışdır. 15 dəqiqə soyuducuda saxla.", "Tavada yağı qızdırıb toyuğu qızart. Sarımsaq, zəncəfil və qalan ədviyyatı əlavə et.", "Pomidor püresini tök, zəif odda 12–15 dəqiqə bişir. Toyuğun daxili temperaturu 74°C olmalıdır.", "Qaymağı əlavə et, 2 dəqiqə qarışdır və ayrıca bişirdiyin düyü ilə servis et."]
  },
  {
    slug: "darcinli-rulet", title: "Darçınlı rulet", description: "Yumşaq mayalı xəmir və ətirli darçın içliyi.", category: "Desert", minutes: 110, servings: 8, difficulty: "Orta", image: food("darcin"), venue: "cinnabon",
    ingredients: [i("Un", 350, "q", "market.173"), i("İlıq süd", 180, "ml","market.268"), i("Quru maya", 6, "q"), i("Şəkər", 45, "q"), i("Yumurta", 1, "ədəd"), i("Kərə yağı", 80, "q","pendir.kere"), i("Qəhvəyi şəkər", 70, "q"), i("Darçın", 2, "ç.q."), i("Krem pendir", 100, "q"), i("Şəkər kirşanı", 30, "q")],
    steps: ["Un, maya, süd, şəkər, yumurta və 40 q yumşaq yağla xəmir yoğur. 45 dəqiqə mayalandır.", "Xəmiri düzbucaqlı aç, qalan yağı sürt, qəhvəyi şəkər və darçını səp. Bük və 8 hissəyə kəs.", "Yağlanmış qaba düz, 15 dəqiqə saxla. 180°C sobada 20–25 dəqiqə bişir.", "Krem pendirlə şəkər kirşanını qarışdır və ilıq ruletlərin üzərinə çək."]
  },
  {
    slug: "tiramisu", title: "Yumurtasız tiramisu", description: "Espresso, maskarpone və kakao ilə sobasız italyan deserti.", category: "Desert", minutes: 20, servings: 4, difficulty: "Asan", image: food("tiramisu"), venue: "toskana",
    ingredients: [i("Savoyardi peçenyesi", 150, "q"), i("Maskarpone", 250, "q"), i("Soyuq qaymaq", 200, "ml"), i("Şəkər kirşanı", 40, "q"), i("Soyumuş espresso", 150, "ml"), i("Kakao", 1, "x.q.")],
    steps: ["Soyuq qaymaq və şəkər kirşanını yumşaq, sabit köpük olana qədər çal. Maskarponeni ehtiyatla qarışdır.", "Peçenyeləri soyumuş espressoya hər iki tərəfdən qısa müddət batır və qaba düz.", "Kremin yarısını yay, ikinci peçenye qatını və qalan kremi əlavə et.", "Soyuducuda ən azı 4 saat saxla, servis etməzdən əvvəl kakao səp."],
    tip: "Hazırlıq 20 dəqiqədir; soyuducuda dincəlmə müddəti ayrıca 4 saatdır."
  },
  {
    slug: "ciyelekli-matcha", title: "Buzlu çiyələkli matcha", description: "Çiyələk püresi, soyuq süd və yaşıl matcha – üç rəngli kafe içkisi.", category: "İçki", minutes: 10, servings: 1, difficulty: "Asan", image: food("starbucks/iced-strawberry-matcha"), venue: "starbucks",
    trend: { year: 2025, url: "https://mikatamatcha.com/blogs/matcha-recipes/strawberry-shortcake-iced-matcha-just-like-blank-street-s-only-better" },
    ingredients: [i("Çiyələk", 80, "q", "goyerti.ciyelek"), i("Matcha tozu", 2, "q"), i("İlıq su", 40, "ml"), i("Süd", 180, "ml","market.268"), i("Bal", 1, "ç.q.","pendir.bal"), i("Buz", null, "istəyə görə")],
    steps: ["Çiyələyi balla əzib stəkanın dibinə qoy.", "Matchanı ələkdən keçir, ilıq su ilə köpüklənənə qədər qarışdır.", "Stəkana buz və süd əlavə et. Matchanı yavaşca üzərinə tök.", "Rəngli qatları təqdim et və içməzdən əvvəl qarışdır."]
  },
  {
    slug: "smash-burger-tako", title: "Smash burger tako", description: "Nazik tortilla üzərində xırtıldayan burger kotleti, pendir və sous.", category: "Əsas yemək", minutes: 25, servings: 2, difficulty: "Asan", image: food("tako"), venue: "meksika",
    trend: { year: 2023, url: "https://www.getflavor.com/finding-opportunity-in-the-smash-taco-craze/" },
    ingredients: [i("Kiçik tortilla", 4, "ədəd"), i("Mal əti qiyməsi", 300, "q"), i("Çedar", 4, "dilim","pendir.cedar"), i("Kahı", 4, "yarpaq"), i("Turşu xiyar", 2, "ədəd"), i("Mayonez", 2, "x.q."), i("Xardal", 1, "ç.q."), i("Duz və istiot", null, "zövqə görə")],
    steps: ["Qiyməni dörd hissəyə böl və hər tortillanın bir üzünə nazik qatla yay. Duz və istiot səp.", "Qızğın tavaya qiymə tərəfi aşağı olmaqla yerləşdir. Ət tam bişib 71°C-yə çatanda tortillanı çevir.", "Çedarı əlavə et və qapağı örtüb pendiri ərit.", "Kahı və turşu xiyarı əlavə et. Mayonezlə xardalı qarışdırıb üzərinə çək və ikiqat bük."]
  },
  {
    slug: "xiyar-salati", title: "Viral xiyar salatı", description: "Soya sousu, küncüt, sarımsaq və xırtıldayan xiyarın sürətli qarışığı.", category: "Salat", minutes: 10, servings: 2, difficulty: "Asan", image: food("xiyar"),
    trend: { year: 2024, url: "https://abcnews.com/GMA/Food/viral-cucumber-salad-creator-reveals-flavor-combo-coming/story?id=112776347" },
    ingredients: [i("Xiyar", 2, "ədəd","goyerti.xiyar"), i("Soya sousu", 1, "x.q."), i("Düyü sirkəsi", 1, "x.q."), i("Küncüt yağı", 1, "ç.q."), i("Küncüt toxumu", 1, "ç.q."), i("Sarımsaq", 1, "diş"), i("Göy soğan", 2, "sap","goyerti.gem-sogan"), i("Pul bibər", null, "istəyə görə")],
    steps: ["Xiyarları yuyub nazik dairələr şəklində doğra.", "Soya sousu, sirkə, küncüt yağı, əzilmiş sarımsaq və bibəri qarışdır.", "Xiyarları qapaqlı geniş qaba tök, sous və göy soğanı əlavə et. Qapağı bağlayıb yüngülcə silkələ.", "Küncüt səp, 5 dəqiqə dincəlt və servis et."]
  },
];
export const recipeOf = (slug: string) => recipes.find(r => r.slug === slug);
/** Hər bazar ertəsi, Bakı vaxtı, redaksiya siyahısındakı ilk seçim dəyişir. */
export const weeklyRecipe = (minutes: number) => {
  const items = recipes.filter(r => r.trend);
  // Unix epoxası cümə axşamı idi; +3 gün bazar ertəsinin başlanğıcına uyğun gəlir.
  const week = Math.floor((minutes + 240 + 3 * 1440) / (7 * 1440));
  return items[((week % items.length) + items.length) % items.length];
};
