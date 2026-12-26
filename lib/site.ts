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
  name: "OZİO",
  slogan: "Xoşbəxtlik qapında!",
  app: "https://onelink.to/ozioaz",
  partnerForm: "https://forms.gle/376te4QuLwUyAcCPA",
  phone: "+994 55 900 43 08",
  email: "info@ozio.az",
};

const instagram = "M8 2.5h8A5.5 5.5 0 0 1 21.5 8v8a5.5 5.5 0 0 1-5.5 5.5H8A5.5 5.5 0 0 1 2.5 16V8A5.5 5.5 0 0 1 8 2.5zm0 2A3.5 3.5 0 0 0 4.5 8v8A3.5 3.5 0 0 0 8 19.5h8a3.5 3.5 0 0 0 3.5-3.5V8A3.5 3.5 0 0 0 16 4.5zm4 2.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z";
/** mark: eyni şəbəkədəki iki hesabı ayıran hərf */
export const social: { name: string; url: string; icon: string; mark?: string }[] = [
  { name: "Instagram, Market", url: "https://www.instagram.com/ozio.market/", icon: instagram, mark: "M" },
  { name: "Instagram, Plus", url: "https://www.instagram.com/ozioplus.az/", icon: instagram, mark: "+" },
  { name: "Facebook", url: "https://facebook.com/ozioplus.az/", icon: "M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.4a24 24 0 0 0-2.8-.2c-2.9 0-4.9 1.8-4.9 5v2.3H7V13h3v9z" },
  { name: "TikTok", url: "https://www.tiktok.com/@ozio.az", icon: "M16 2c.3 2.6 1.8 4.2 4.5 4.5V10a8 8 0 0 1-4.5-1.4V16a5.7 5.7 0 1 1-5.7-5.7h1v3.4h-1a2.3 2.3 0 1 0 2.3 2.3V2z" },
  { name: "YouTube", url: "https://www.youtube.com/@ozioaz", icon: "M22 8a3 3 0 0 0-2.3-2.4C18 5.2 12 5.2 12 5.2s-6 0-7.7.4A3 3 0 0 0 2 8a30 30 0 0 0 0 8 3 3 0 0 0 2.3 2.4c1.7.4 7.7.4 7.7.4s6 0 7.7-.4A3 3 0 0 0 22 16a30 30 0 0 0 0-8Zm-12 1v6l5.2-3z" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/ozioplus", icon: "M5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3.2 8.5h3.6V21H3.2zm6.3 0H13v1.7c.7-1.2 2-2 3.5-2 3.8 0 4.5 2.4 4.5 5.5V21h-3.6v-6.5c0-1.6 0-3-2-3-2 0-2.3 1.6-2.3 3V21H9.5z" },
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
  { q: "OZİO Market-də qiymətlər mağazadakı rəf qiymətləri ilə eynidirmi?", a: "Bəli, OZİO Market-də məhsullar fiziki mağazalardakı rəf qiymətləri ilə eyni qiymətə satılır." },
  { q: "OZİO Plus nədir?", a: "OZİO Plus bonus (keşbek) proqramıdır. Tətbiq və ya kartla 100-dən çox tərəfdaş mağazada alış-veriş edərək keşbek qazanır, topladığınız bonusları növbəti alış-verişdə istifadə edirsiniz." },
  { q: "OZİO Plus proqramına necə qoşula bilərəm?", a: "App Store və ya Google Play-də «OZİO» yazıb tətbiqi yükləyin. Proqrama qoşulmaq üçün tətbiqdə qeydiyyatdan keçmək kifayətdir." },
  { q: "OZİO 10-lar Klubunda 10-cu alış-verişin hədiyyəsini necə qazanım?", a: "Tətbiqdə kartınızı seçin və ay ərzində fiziki marketlərdə 9 alış-veriş edin. 10-cu alış-veriş üçün endirim kuponu balansınıza əlavə olunur." },
];
