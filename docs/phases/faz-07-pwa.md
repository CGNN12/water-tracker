# Faz 7 — PWA

**Durum:** Tamamlandı
**Branch:** `faz-07-pwa`

## Amaç
Uygulamayı Android'de yüklenebilir ve offline çalışır hale getirmek.

## Kapsam
- vite-plugin-pwa ile manifest (ad: Su) ve service worker
- Uygulama ikonları (maskable dahil)
- Offline çalışma
- Chrome'dan ana ekrana yükleme
- Açılış animasyonu: ekranı alttan dolduran dalga

## Kapsam dışı
- Bildirim

## Bitti kriterleri
- Android Chrome'da yüklenebiliyor, internet yokken açılıp kullanılabiliyor.

## Kararlar
- İkon: açık zemin (#F5F9FC) üstünde mavi damla. Kaynak `public/icon.svg`; PNG'ler bir kez üretilip commit'lendi.
- Manifest: ad ve kısa ad "Su", `standalone`, arka plan ve tema rengi #F5F9FC (Android splash'ı da açık).
- Güncelleme: yeni sürüm hazır olunca üstte "Yeni sürüm hazır · Yenile" kapsülü; kapatma yok, Yenile'ye basınca güncellenir.
- Açılış animasyonu: her soğuk açılışta mavi dalga alttan ~1,2 sn'de ekranı doldurur, ortadaki damla su altında beyaza döner, sonra su aşağı çekilir ve uygulama görünür.
- Service worker, SPA `index.html` önbelleğe girsin diye `react-router.config.ts` içindeki `buildEnd`'de yeniden üretiliyor.
