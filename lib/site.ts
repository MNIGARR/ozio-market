/** Sifarişlərin gedəcəyi WhatsApp nömrəsi, yalnız rəqəmlə (məs. 994501234567).
 *  Yazılanda sifariş səhifəsində "WhatsApp-la göndər" düyməsi çıxır. */
export const WHATSAPP_NUMBER = "";

/** Nümunə rejimi: sifariş heç yerə göndərilmir, statusu səhifədən əl ilə dəyişmək olur.
 *  Real sifariş sistemi qoşulanda false edin. */
export const DEMO = true;

/** Köhnə /milli səhifəsinin footer məlumatı. Boş sətirlər görünmür. */
export const contact = { phone: "", address: "", hours: "" };

/** Aşağıdakıların hamısı ozio.az saytındakı açıq məlumatdır */
export const ozio = {
  name: "Ozio",
  slogan: "Xoşbəxtlik qapında!",
  app: "https://onelink.to/ozioaz",
  partnerForm: "https://forms.gle/376te4QuLwUyAcCPA",
  phone: "+994 55 900 43 08",
  email: "info@ozio.az",
};

export const social = [
  { name: "Instagram, Market", url: "https://www.instagram.com/ozio.market/" },
  { name: "Instagram, Plus", url: "https://www.instagram.com/ozioplus.az/" },
  { name: "Facebook", url: "https://facebook.com/ozioplus.az/" },
  { name: "TikTok", url: "https://www.tiktok.com/@ozio.az" },
  { name: "YouTube", url: "https://www.youtube.com/@ozioaz" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/ozioplus" },
];

/** Loqolar: public/partners/{id}.webp. dark: ağ yazılı loqo, tünd fon istəyir. */
export const references: { id: string; name: string; dark?: boolean }[] = [
  { id: "azal", name: "AZAL Miles" },
  { id: "azcake", name: "Azcake" },
  { id: "badamli", name: "Badamlı" },
  { id: "bolmart", name: "Bolmart" },
  { id: "bolt", name: "Bolt" },
  { id: "by-ruslan", name: "By Ruslan" },
  { id: "coca-cola", name: "Coca-Cola" },
  { id: "coffeein", name: "Coffeein" },
  { id: "corekci", name: "Çörəkçi" },
  { id: "ellab", name: "Ellab" },
  { id: "grandmart", name: "Grandmart" },
  { id: "megastore", name: "Megastore" },
  { id: "novas-home", name: "Novas Home" },
  { id: "referans", name: "Referans" },
  { id: "rosko", name: "Rosko" },
  { id: "saglam-aile", name: "Sağlam Ailə" },
  { id: "samfi", name: "Şam-Fi" },
  { id: "saurma-n1", name: "Şaurma №1" },
  { id: "turizm-az", name: "Turizm.az", dark: true },
  { id: "veyseloglu", name: "Veysəloğlu" },
  { id: "vumart", name: "Vumart" },
];

export const faq = [
  { q: "Ozio Market-də qiymətlər mağazadakı rəf qiymətləri ilə eynidirmi?", a: "Bəli, Ozio Market-də məhsullar fiziki mağazalardakı rəf qiymətləri ilə eyni qiymətə satılır." },
  { q: "Ozio Plus nədir?", a: "Ozio Plus bonus (keşbek) proqramıdır. Tətbiq və ya kartla 100-dən çox tərəfdaş mağazada alış-veriş edərək keşbek qazanır, topladığınız bonusları növbəti alış-verişdə istifadə edirsiniz." },
  { q: "Ozio Plus proqramına necə qoşula bilərəm?", a: "App Store və ya Google Play-də «OZİO» yazıb tətbiqi yükləyin. Proqrama qoşulmaq üçün tətbiqdə qeydiyyatdan keçmək kifayətdir." },
  { q: "Ozio 10-lar Klubunda 10-cu alış-verişin hədiyyəsini necə qazanım?", a: "Tətbiqdə kartınızı seçin və ay ərzində fiziki marketlərdə 9 alış-veriş edin. 10-cu alış-veriş üçün endirim kuponu balansınıza əlavə olunur." },
];
