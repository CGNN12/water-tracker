# Faz 4 — Su ekleme sayfası

**Durum:** Tamamlandı
**Branch:** `faz-04-su-ekleme-sayfasi`

## Amaç
Ana sayfa: günlük ilerlemeyi göstermek ve hızlıca su eklemek.

## Kapsam
- Günlük hedefe göre dolan animasyonlu gösterge
- Bugünün toplamı / hedef (animasyonlu sayaç)
- Hızlı ekleme kapsülleri (ayarlardaki miktarlar)
- Özel miktar girişi
- Ekleme sonrası geri al

## Kapsam dışı
- Geçmiş, ayar düzenleme

## Bitti kriterleri
- Su eklenince gösterge ve toplam animasyonla güncelleniyor, geri al çalışıyor.

## Kararlar
- Gösterge: dalgalı daire. Seviye yayla yükselir, yüzeyde sürekli iki katmanlı dalga var; ortada animasyonlu toplam ve "/ hedef ml".
- Hedefe ulaşınca küçük kutlama: dalga yeşilimsi tona geçer, gösterge kısa bir ölçek animasyonu yapar, "Hedefe ulaştın" yazısı çıkar. Kutlama sayfa açılışında değil, hedef o anda aşıldığında oynar.
- Hedef eklemeyi engellemez. Gösterge %100'de dolu kalır, sayaç ve geçmiş aşılan miktarı olduğu gibi gösterir.
- Özel miktar: alttan açılan yüzen panel, kenarlara değmez. Yalnızca rakam, en fazla 4 hane; Enter ile eklenir.
- Geri al: navigasyonun üstünde 5 saniye duran yüzen kapsül, yalnızca son eklemeyi geri alır. Yeni ekleme süreyi baştan başlatır. Kalan süreyi gösteren 3 px yuvarlak uçlu çizgi yalnızca kapsülün düz tabanında durur, sağ alttan sol alta kısalır.
- Klavye açılınca panel görünür kalsın diye viewport'a `interactive-widget=resizes-content` eklendi.
- Ekleme sırasında kısa titreşim (`navigator.vibrate`, destekleyen cihazlarda).
- Yeni kural (CLAUDE.md): hiçbir bileşen ekran çerçevesine temas etmez.

## Bileşenler (`app/components/`)
`water-gauge.tsx`, `animated-number.tsx`, `quick-add.tsx`, `custom-amount-sheet.tsx`, `undo-pill.tsx`; sayfa `app/routes/home.tsx`.
