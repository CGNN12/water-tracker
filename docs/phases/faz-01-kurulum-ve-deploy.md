# Faz 1 — Kurulum ve deploy

**Durum:** Tamamlandı
**Branch:** `faz-01-kurulum-ve-deploy`

## Amaç
Boş ama çalışan bir uygulamayı Cloudflare'e deploy edilmiş halde ayağa kaldırmak.

## Kapsam
- npm + Vite + TypeScript
- React Router (framework mode, SPA, `ssr: false`)
- Tailwind v4 + HeroUI v3
- Motion, lucide-react
- Biome (lint/format) ve `package.json` script'leri
- Cloudflare Worker (statik asset) yapılandırması (`wrangler`)
- GitHub → Cloudflare Workers Builds bağlantısı (main'e merge → deploy)

## Kapsam dışı
- Tasarım, sayfalar, veri, PWA

## Bitti kriterleri
- `npm run dev` ve `npm run build` çalışıyor.
- Uygulama Cloudflare URL'inde açılıyor.
- Main'e merge sonrası otomatik deploy çalışıyor.
