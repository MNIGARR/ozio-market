# OZİO Market — QA hesabatı və yeniliklər

**Yoxlama tarixi:** 28 dekabr 2026
**Baza commit:** `e82a6be`
**Lokal branch:** `feat/ozio-cinematic-recipes`

## Dəyişikliklər

- Ana səhifədə açılışdakı köhnə tam ekran intro və dörd xidmət paneli əvəzinə restoran səhifəsinin kinematoqrafik üslubunda yeni beşsəhnəli hero: keşf, restoran, market, e-ticarət, kuryer. Mövcud şəkillər, üzən elementlər, parallax, avtomatik və əl ilə keçidlər, pauza, klaviatura, swipe və reduced-motion dəstəyi. Restoran səhifəsinin öz animasiyası saxlanılıb.
- `/reseptler` və `/reseptler/[slug]`: 11 Azərbaycan dilində resept; kateqoriya, axtarış, hazırlanma müddəti, porsiyalar, çətinlik, ölçülər və addımlar. İnqrediyentlər üçün checklist və uyğun məhsul varsa kataloqdan səbətə əlavə etmək imkanı (məhsullar demo kataloqa aiddir). Kataloqda dəqiq uyğunluğu olmayan inqrediyentlər üçün axtarış; hər inqrediyentin satışda olduğuna zəmanət yoxdur.
- Həftəlik trend resepti Bakı vaxtı ilə bazar ertəsi üç seçilmiş trend arasında avtomatik dəyişir. Yeni trendlər internetdən avtomatik toplanmır; `lib/recipes.ts` redaktə edilməlidir. Bəzi yemək şəkilləri illustrativdir.
- Ana səhifədə resept kartları, header/footer menyusu və ümumi axtarış inteqrasiyası.
- Sürətli yazıb Enter vuranda axtarışın boş sorğu göndərməsi ilə bağlı hydration problemi aradan qaldırılıb.
- Mobil menyuda alt kateqoriyalar əlçatan edilib; 404 səhifəsində təkrarlanan header/footer düzəldilib.

## Təkrarlana bilən QA nəticəsi

`npm ci`, `npm run build`: uğurlu. Next.js production build, TypeScript və statik səhifələrin generasiyası keçib.

`npm run test:e2e`: **11/11 keçdi** (lokal production build, headless Chromium).
1. Resept identifikatorları, şəkillər, kataloq əlaqələri və həftəlik rotasiya.
2. Kataloq məhsul və seçim şəkillərinin mövcudluğu.
3. Hero pauza, əllə səhnə seçimi, xidmətlərə keçid.
4. Avtomatik keçid, reduced-motion.
5. Resept filtri, axtarış, detallar, checklist, səbətə əlavə, yenilənmədən sonra səbət.
6. Ümumi axtarış, boş nəticə, 404 və tək header.
7. Restoran filtri, səbət miqdarı, ünvan, checkout validasiyası, lokal demo sifariş.
8. 390px mobil ekran, menyu, dark mode, resept detalları.
9. 12 əsas səhifə, bütün məkan və resept səhifələrinin HTTP 200 cavabı.
10. Kupon şərtləri, ilk sifariş şərti və məbləğ hesablaması.
11. 320px mobil ekran, hero düymələri, daşma olmaması.

Desktop və mobil ekran görüntüləri paketdədir. Real ödəniş, real sifariş, real hesab və real kuryer test olunmayıb. Safari/Firefox, fiziki cihazlar, yük, təhlükəsizlik penetrasiya testi və Lighthouse ölçüləri tamamlanmayıb.

## Növbəti mərhələdə görülməli işlər

| Prioritet | Tapıntı | Tövsiyə |
|---|---|---|
| P0 — real istifadədən əvvəl | Hesab, sifariş, ünvan, səbət və digər vəziyyətlər localStorage/demo məntiqindədir; sosial giriş real OAuth deyil. | Backend, verilənlər bazası, autentifikasiya, server-side authorization və istifadəçi məlumatlarının ayrılması. Demo olduğunu aydın göstərmək. |
| P0 | Checkout real ödəniş, stok, sifariş və kuryer sisteminə bağlı deyil. | Serverdə qiymət və stok yoxlaması, ödəniş provayderi, sifariş statusları, kuryer inteqrasiyası. |
| P1 | Marketlər arasında eyni demo məhsul siyahıları təkrar olunur; qiymətlər, rəylər və çatdırılma məlumatları nümunədir. | Hər mağazanın ayrıca etibarlı məhsul, stok və qiymət mənbəyi; dəyişikliklərin sinxronlaşdırılması. |
| P1 | Trend reseptləri statik kurasiya ilə gəlir. | Admin panelindən resept idarəsi, dərc/silinmə, trend mənbəsi və tarix. |
| P2 | Geniş kataloq və çoxsaylı vizual aktivlər. Performans metrikləri ölçülməyib. | Lighthouse, real 3G/4G və zəif cihaz ölçüləri; nəticəyə əsasən şəkil və bundle optimizasiyası. |
| P2 | Chromium və emulyasiya testləri ilə məhdud QA. | Safari, Firefox, real Android/iOS, ekran oxuyucusu və əlçatanlıq yoxlaması; CI pipeline. |

## Lokal işə salmaq

```bash
npm ci
npm run dev
```

## Testləri yenidən icra etmək

```bash
npm ci
npm run build
npx playwright install chromium
npm run test:e2e
```

Əgər mühitdə ayrıca Chromium quraşdırılıbsa, `CHROMIUM_PATH=/path/to/chromium npm run test:e2e` istifadə etmək olar.

Bu dəyişikliklər lokal branch-də hazırlanıb. GitHub-a yazma autentifikasiyası əlçatan olmadığı üçün push edilməyib və Vercel production saytı dəyişdirilməyib.
