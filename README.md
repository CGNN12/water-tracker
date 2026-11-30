# 💧 Su: Su Takip PWA'sı

Günde ne kadar su içtiğini takip eden, telefona kurulabilen ve internet olmadan da çalışan sade bir PWA.

**🔗 Canlı:** [water-tracker.cagannergis.workers.dev](https://water-tracker.cagannergis.workers.dev). Telefonda açıp "Ana ekrana ekle" ile uygulama gibi kurabilirsin.

## ✨ Özellikler

- **Su Ekle:** Günlük hedefe göre dolan, dalgalı tam ekran bir su göstergesi var. Hızlı ekleme kapsülleri (varsayılan 200 / 330 / 500 ml) ve özel miktar seçeneği de burada. Yanlış eklediğin kaydı tek dokunuşla geri alabilirsin.
- **Geçmiş:** Kayıtlar gün gün kartlara ayrılıyor. Her gün için hedefe ulaşıp ulaşmadığın ve o günün kayıtları görünüyor; istediğin kaydı silebilirsin.
- **Ayarlar:** Günlük hedefi ve hızlı ekleme miktarlarını değiştirebilirsin. Hedef değişikliği bugünden itibaren geçerli oluyor, geçmiş günler kendi zamanındaki hedefle değerlendirilmeye devam ediyor.
- **Çevrimdışı ve gizli:** Tüm veri cihazda (IndexedDB) duruyor. Hesap, sunucu ya da takip yok.
- **Bol animasyon:** Sayaçlar, geçişler, dokunuş geri bildirimleri ve açılışta bir dalga animasyonu var.

## 🛠️ Teknolojiler

| Alan | Kullanılan |
| --- | --- |
| Arayüz | React 19 + React Router (framework mode, SPA) |
| Bileşenler | HeroUI v3 (Tailwind CSS v4), lucide-react |
| Animasyon | Motion |
| Veri | Dexie (IndexedDB), `useLiveQuery` ile reaktif okuma |
| PWA | vite-plugin-pwa |
| Kod kalitesi | TypeScript, Biome |
| Yayın | Cloudflare Workers (statik asset), GitHub'dan otomatik deploy |

Görünüm Material 3 (Material You + Expressive) diline göre tasarlandı. Renk rolleri ve hareket token'ları [`docs/gorunum.md`](docs/gorunum.md) dosyasında anlatılıyor.

## 🚀 Çalıştırma

```bash
npm install
npm run dev        # geliştirme sunucusu
npm run build      # production build
npm run typecheck  # tip kontrolü
npm run lint       # Biome ile lint
```

## 🧭 Nasıl geliştirildi?

Proje baştan fazlara bölündü ([`docs/phases`](docs/phases)). Her faz ayrı bir branch'te geliştirildi ve PR ile birleştirildi: kurulum ve deploy → tasarım temeli → veri katmanı → sayfalar → PWA → son cila. Yapay zekâ (Claude) ile birlikte çalışıldı. Projenin kuralları [`CLAUDE.md`](CLAUDE.md) dosyasında yazılı.
