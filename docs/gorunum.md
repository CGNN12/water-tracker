# Görünüm — Material 3 (Material You + Expressive)

Su'nun bileşenlerini Material 3 diline yaklaştırmak için tasarım belgesi. Kod bu belgedeki rol ve token adlarını kullanır; bileşenlerde hex, px veya elle yazılmış yay değeri olmaz.

Durum: **kararlar tamam**, uygulama bekliyor.

## 1. Renk rolleri

Tek tema, açık. Bileşenler yalnızca aşağıdaki rol adlarını kullanır.

| Rol | Kullanım |
|---|---|
| `primary` | Ana eylem (Kaydet, seçili sekme göstergesi, gösterge dolgusu) |
| `on-primary` | `primary` üstündeki metin/ikon |
| `primary-container` | Vurgulu ama ikincil öğeler (hızlı ekleme kapsülleri) |
| `on-primary-container` | `primary-container` üstündeki metin/ikon |
| `secondary-container` | Sakin dolgu (form alanı, liste satırı, pasif etiket) |
| `on-secondary-container` | `secondary-container` üstündeki metin/ikon |
| `tertiary-container` | Hedefe ulaşıldı rozeti gibi ayrışması gereken vurgular |
| `on-tertiary-container` | `tertiary-container` üstündeki metin/ikon |
| `surface` | Sayfa zemini (su arka planının arkası) |
| `surface-container` | Kart, alttan açılan ekran |
| `surface-container-high` | Kart içindeki iç içe öğeler, navigasyon kapsülü |
| `on-surface` | Ana metin |
| `on-surface-variant` | İkincil metin (saat, birim, açıklama) |
| `error` | Silme eylemi, hata metni |
| `error-container` / `on-error-container` | Silme onayı zemini |

Kısaltma: belgede ve kodda `surface-high` = `surface-container-high`.

### Projeye özel roller

| Rol | Neden |
|---|---|
| `water` / `water-back` | Ön ve arka dalga. Şu an `water.tsx` içinde sabit hex. |
| `on-water` | Su altında kalan kapsüllerin metin/ikonu (bugünkü `text-white`). |
| `water-container` | Su altındaki kapsül zemini: saydam. |
| `water-outline` | Su altındaki kapsülün 1.5px beyaz kenar çizgisi (%80). Bkz. Derinlik → istisna. |

### Palet

**Seçilen: A — Gök.** B ve C karşılaştırma için aşağıda duruyor; önizleme sayfası kalkınca belgeden de çıkarılır.

Değerler M3 ton paletinin açık şemasına göre seçildi (primary ton 40, container ton 90, surface ton 98…). Uygulama sırasında kontrast (metin için en az 4.5:1) yeniden doğrulanır.

**A — Gök** (kaynak `#3b9eff`, bugünkü renk) — seçildi

| Rol | Değer |
|---|---|
| primary / on-primary | `#0061a4` / `#ffffff` |
| primary-container / on- | `#d1e4ff` / `#001d36` |
| secondary-container / on- | `#d7e3f8` / `#101c2b` |
| tertiary-container / on- | `#c8f0e3` / `#002019` |
| surface | `#f8f9ff` |
| surface-container | `#eceef4` |
| surface-high | `#e6e8ee` |
| on-surface / on-surface-variant | `#191c20` / `#42474e` |
| error / error-container | `#ba1a1a` / `#ffdad6` |
| water / water-back | `#3b9eff` / `#9fd0ff` |

**B — Turkuaz** (kaynak `#00a5b5`)

| Rol | Değer |
|---|---|
| primary / on-primary | `#006874` / `#ffffff` |
| primary-container / on- | `#9eefff` / `#001f24` |
| secondary-container / on- | `#cde7ec` / `#051f23` |
| tertiary-container / on- | `#d8e2ff` / `#0d1a35` |
| surface | `#f5fafb` |
| surface-container | `#e9eff0` |
| surface-high | `#e3e9ea` |
| on-surface / on-surface-variant | `#171d1e` / `#3f484a` |
| error / error-container | `#ba1a1a` / `#ffdad6` |
| water / water-back | `#22b8c8` / `#9be6ee` |

**C — Derin okyanus** (kaynak `#4a62d6`)

| Rol | Değer |
|---|---|
| primary / on-primary | `#3f5aa9` / `#ffffff` |
| primary-container / on- | `#dce1ff` / `#00164e` |
| secondary-container / on- | `#dee1f9` / `#161b2c` |
| tertiary-container / on- | `#c2f0ea` / `#00201d` |
| surface | `#fbf8ff` |
| surface-container | `#efedf4` |
| surface-high | `#e9e7ef` |
| on-surface / on-surface-variant | `#1b1b21` / `#45464f` |
| error / error-container | `#ba1a1a` / `#ffdad6` |
| water / water-back | `#5b7cf0` / `#b6c6ff` |

Hedefe ulaşma yeşili (`#20a585`) üç palette de `tertiary-container` rolüne taşınır; ayrı bir yeşil kalmaz.

## 2. Şekil

M3 şekil ölçeği, token adlarıyla:

| Token | Değer | Kullanım |
|---|---|---|
| `shape-xs` | 4px | — |
| `shape-sm` | 8px | — |
| `shape-md` | 12px | Basılı buton/etiket |
| `shape-lg` | 16px | Basılı büyük buton |
| `shape-xl` | 28px | Kart, alttan açılan ekran |
| `shape-full` | 9999px | Buton, etiket, form alanı, navigasyon |

- **Buton ve etiketler tam hap.** Basınca köşe `shape-full` → `shape-md` olur (büyük butonlarda `shape-lg`), bırakınca yayla geri döner.
- **Kartlar `shape-xl` (28px).**
- **İç içe yarıçap:** iç = dış − boşluk. Örnek: 28px kart, 16px iç boşluk → içerideki öğe 12px. Hap içindeki hap yine hap kalır.
- Yarıçap hesabı bileşende elle yapılmaz; kart iç boşluğu ve iç yarıçap birlikte token olarak verilir (`card-padding`, `card-inner-shape`).

## 3. Dokunma alanı

- Dokunulan her öğe en az **48 × 48 px**. Token: `touch-min`.
- Görünür boyut küçükse (ör. 40px ikon butonu) dokunma alanı görünmez dolguyla 48px'e tamamlanır.
- Bugün 44px olan satırlar (gün kartı "Kayıtları göster", kayıt satırı) 48px'e çıkar.

## 4. Derinlik

- **Kenarlık yok.** `--border`, `--separator` ve `.glass` içindeki kenar çizgisi kalkar.
- **Tek istisna — su altı:** Su seviyesi bir kapsülün hizasına gelince kapsül bugünkü gibi saydam zemin + 1.5px beyaz kenar çizgisi (`water-outline`) + beyaz yazıya geçer. Seçili sekme ve Kaydet beyaz dolu, yazısı `primary`.
- Derinlik **tonal yükseklikle** verilir: `surface` → `surface-container` → `surface-high`. Üstteki katman bir ton koyu/dolu olur.
- **Gölge sadece yüzen parçalarda:** alt navigasyon, alttan açılan ekran, geri al kapsülü, güncelleme kapsülü. Kartlarda ve satırlarda gölge yok.
- İki gölge seviyesi: `elevation-2` (navigasyon, kapsüller), `elevation-3` (alttan açılan ekran).

## 5. Boşluk

4px ızgara: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-5` 20, `space-6` 24, `space-8` 32, `space-10` 40, `space-12` 48.

## 6. Hareket

M3 Expressive yayları: **stiffness + damping ratio**. Motion'a `damping = oran × 2 × √(stiffness × kütle)` ile çevrilir (kütle 1).

| Token | Stiffness | Damping ratio | Kullanım |
|---|---|---|---|
| `spatial-fast` | 800 | 0.6 | Basma tepkisi, küçük öğeler, şekil değişimi |
| `spatial-default` | 380 | 0.8 | Sekme göstergesi, kapsül giriş/çıkış, kart açılma |
| `spatial-slow` | 200 | 0.8 | Alttan açılan ekran, sayfa geçişi |
| `effects-fast` | 3800 | 1 | Renk/opaklık, küçük |
| `effects-default` | 1600 | 1 | Renk/opaklık, genel |
| `effects-slow` | 800 | 1 | Perde (scrim) |

- **Spatial** yaylar (konum, boyut, şekil) hafif seker (oran < 1). **Effects** yaylar (renk, opaklık) sekmez (oran 1).
- **Basma tepkisi:** M3 Expressive'deki gibi yalnızca şekil değişimi (bkz. Şekil) + `state-pressed` katmanı (%10 `on-*` rengi). Ölçek küçülmesi (`whileTap scale`) kalkar.
- Gösterge sayacı ve su seviyesi kendi yavaş yaylarını korur ama değerleri de bu dosyadan gelir.

## 7. Dosya düzeni

| Dosya | İçerik |
|---|---|
| `app/theme.css` | Tüm renk, şekil, boşluk, gölge token'ları; HeroUI değişkenlerinin bu rollere eşlenmesi; Tailwind `@theme` tanımları |
| `app/motion.ts` | Tüm yaylar, süreler, basma tepkisi |
| `app/components/ui/` | Temel bileşenler: `Button`, `IconButton`, `Card`, `Field`, `Sheet`, `SegmentedTabs` |

HeroUI eşlemesi (örnek): `--accent` → `primary`, `--accent-foreground` → `on-primary`, `--surface` → `surface-container`, `--surface-secondary` → `surface-high`, `--foreground` → `on-surface`, `--muted` → `on-surface-variant`, `--danger` → `error`.

## 8. Kararlar

| Konu | Karar |
|---|---|
| Palet | A — Gök |
| Temel bileşenler | Bugünkü gibi kendi Motion bileşenlerimiz; HeroUI yalnızca CSS değişkenleri için kalır |
| Alttan açılan ekran | Yüzen, dört köşesi 28px, kenarlara değmez |
| Basma tepkisi | Yalnızca şekil değişimi + basılı durum katmanı, ölçek yok |
| Yazı tipi | Değişmez (sistem fontu) |
| Su altı görünümü | Bugünkü gibi: saydam zemin + 1.5px beyaz kenar çizgisi ("kenarlık yok" kuralına istisna) |
