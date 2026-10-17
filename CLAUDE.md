# Su — Su Takip PWA

Kişisel kullanım için basit, sade bir su takip uygulaması. Tek kullanıcı, tek cihaz (Android, Chrome). Arayüz dili Türkçe, uygulamanın adı **Su**.

## Stack

- **Paket yöneticisi:** npm
- **Build:** Vite
- **Dil:** TypeScript
- **UI:** React + React Router (framework mode, SPA, `ssr: false`)
- **Bileşenler:** HeroUI v3 (Tailwind v4 üzerine)
- **Animasyon:** Motion
- **İkonlar:** lucide-react
- **Veri:** Dexie (IndexedDB), `useLiveQuery` ile reaktif okuma
- **PWA:** vite-plugin-pwa
- **Lint/format:** Biome
- **Hosting:** Cloudflare Worker (statik asset), GitHub → Workers Builds ile otomatik deploy

Stack dışına paket eklemeden önce kullanıcıya sor.

## Tasarım dili

İstenenler:
- Modern, sade ve net
- Ferahlık — bol boşluk, sakin renkler
- Yüzen kapsüller — yuvarlak hatlı, hafif gölgeli, havada duran öğeler
- Bol animasyon — geçişler, eklemeler, sayaçlar, dokunuş geri bildirimleri
- Hiçbir bileşen ekran çerçevesine temas etmez; havada durma hissi korunur. Tek istisna: tüm sayfaların arkasındaki tam ekran su arka planı

İstenmeyenler:
- Kaotik görünüm
- Keskin ve köşeli yapılar
- Demode görünüm

Tema: **tek tema, açık**. Koyu tema ve tema ayarı yok.

## Sayfalar

Altta yüzen kapsül navigasyon ile üç sayfa:

1. **Su Ekle** (ana sayfa) — günlük hedefe göre dolan gösterge, hızlı ekleme kapsülleri, özel miktar, geri al
2. **Geçmiş** — gün gün ayrılmış kartlar, hedefe ulaşma durumu, günün kayıtları, kayıt silme
3. **Ayarlar** — günlük hedef ve hızlı ekleme miktarları

## Veri

- Tüm veri cihazda (Dexie/IndexedDB). Sunucu, hesap, senkron yok.
- Varsayılanlar: günlük hedef **2000 ml**, hızlı ekleme **200 / 330 / 500 ml**.

## Kapsam dışı

Bildirim/hatırlatma, giriş sistemi, bulut senkron, koyu tema.

## Çalışma kuralları

- Kullanıcının hiçbir cevabı onay anlamına gelmez. Onay ayrıca ve açıkça sorulur.
- Hiçbir işe onaysız başlanmaz. Önce plan sunulur.
- Karar verilmemiş noktalarda inisiyatif alınmaz, sorulur.
- Basit işler gereksiz mühendislik bakış açılarıyla uzatılmaz.

## Faz akışı

- Her iş önce fazlara bölünür. Fazlar `docs/phases/faz-XX-isim.md` dosyalarında.
- Her faz ayrı bir session'da yapılır.
- Faz tek seferde bitmek zorunda değildir. Alt fazlara bölme kararını o fazla ilgilenen agent verir, alt fazları faz dokümanına yazar ve kullanıcıya onaylatır.
- Faz bitince faz dokümanındaki durum güncellenir.

## Git akışı

- Main'e doğrudan push yalnızca ilk commit için yapıldı. Bundan sonra main'e doğrudan push yok.
- Her iş ayrı branch'te: `faz-XX-isim` (alt faz için `faz-XXa-isim` gibi).
- İş bitince PR açılır. Merge'ü kullanıcı yapar.
- Commit mesajları ve PR açıklamaları **Türkçe**, Conventional Commits formatında (`feat:`, `fix:`, `chore:`, `docs:` …).
