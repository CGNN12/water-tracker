# Faz 8 — Son cila ve cihaz testi

**Durum:** Devam ediyor
**Branch:** `faz-08-son-cila` (alt fazlar: `faz-08a-odak`, `faz-08b-tam-ekran-su`, `faz-08c-kapsul-metni`, `faz-08e-kaydet-kapsulu`)

## Amaç
Gerçek cihazda kullanıp son düzeltmeleri yapmak.

## Kapsam
- Android cihazda uçtan uca kullanım testi
- Animasyon ve görsel ince ayar
- Bulunan küçük hataların düzeltilmesi

## Bitti kriterleri
- Kullanıcı uygulamayı günlük kullanıma hazır buluyor.

## Alt fazlar

### 8a — Panellerin odakla açılmaması (`faz-08a-odak`)
**Durum:** Tamamlandı
- Özel miktar paneli ve Ayarlar'daki miktar paneli artık odaklı açılmıyor; klavye alana dokununca açılır.

### 8b — Tam ekran su tasarımı (`faz-08b-tam-ekran-su`)
**Durum:** Tamamlandı

Faz 4'teki dairesel gösterge kararlarının yerini alır.

- Sayfa başlıkları üç sayfadan da kalkar.
- Dairesel gösterge yerine ekranı alttan dolduran, dalgalı tam ekran su. Layout seviyesinde tek bir arka plan; üç sayfada da bugünkü seviyede durur, sayfa geçişinde yeniden animasyon oynamaz.
- Seviye: 0 ml'de su görünmez, hedefte ekranın tepesine ulaşır, hedef aşılınca dolu kalır. Yaylı seviye geçişi, yüzeyde iki katmanlı sürekli dalga.
- Renk: açılış animasyonuyla aynı tonlar (önde accent #3b9eff, arkada daha açık dalga). Hedefe ulaşınca renk değişmez.
- Açılış animasyonu su sıfıra değil bugünkü seviyeye çekilerek biter.
- Su Ekle: üstte büyük sayı ve "Kalan X ml", altta menünün üstünde hızlı ekleme kapsülleri. Yazının su altında kalan kısmı beyaza döner.
- Hedefe ulaşıldığı an sayı kısa ölçek animasyonu yapar, "Kalan" yazısının yerine kalıcı "Hedefe ulaştın" gelir.
- Hızlı ekleme kapsülleri, alt menü, Geri al / Kaydet / Yenile kapsülleri buzlu cam (yarı saydam beyaz + arka plan bulanıklığı + hafif gölge). Menüde aktif sekme mavi kalır, metin açılma animasyonu korunur.
- Geçmiş ve Ayarlar: su arkada bugünkü seviyede; kartlar düz beyaz, suyun üstünde yüzer.
- CLAUDE.md: su arka planı "ekran çerçevesine temas etmez" kuralının tek istisnası.
- Durum çubuğu rengi (#F5F9FC) değişmez. Yeni paket yok.

Uygulama notları:
- `app/components/water.tsx`: `WaterProvider` (bugünkü seviye ve dalga fazları), `WaveLayer`, `WaterBackground`. Dalga fazı saatten türetilir; açılış animasyonu, arka plan ve yazı maskesi aynı dalgayı eş zamanlı çizer.
- `app/components/water-hero.tsx`: sayı ve "Kalan"; beyaz kopya ön dalgayla aynı döşemeden CSS maskesiyle kesilir.
- Açılış animasyonu (`splash-wave.tsx`) aynı `WaveLayer`'ı kullanır; bugünkü seviyeye çekildikten sonra solar.
- `water-gauge.tsx` ve `page-header.tsx` kaldırıldı. Buzlu cam için `app.css`'e `.glass` eklendi.
- Cihaz testi sonrası ek: su menünün arkasındayken tüm menü ikonları beyaz, su yokken seçili olmayanlar gri (`useSubmerged`). Açılışta su bugünkü seviyeye yavaşlayarak oturur, solma çekilmeyle üst üste başlar; açılışta arka dalga da var.

### 8c — Su altındaki kapsüller ve menü saydam (`faz-08c-kapsul-metni`)
**Durum:** Tamamlandı
- Hızlı ekleme ve "Özel" kapsülleri suyun altındayken saydamdır: buzlu cam dolgusu ve gölgesi kalkar, yalnızca beyaz çerçeve (1,5 px, %80) kalır; metin ve ikon beyazdır. Su altında değilken eski görünümdedir (buzlu cam, miktarlar koyu, "Özel" mavi, ikonlar mavi). Her kapsül ayrı ölçülür, geçiş 0,3 sn.
- Alt menü de su arkasındayken saydamdır: buzlu cam ve gölge kalkar, aynı beyaz çerçeve kalır; ikonlar beyaz, seçili sekme beyaz kapsülde mavi ikon ve metinle. Su arkasında değilken eski görünüm (buzlu cam, mavi seçili kapsül, gri ikonlar).

### 8e — Kaydet kapsülü su altında (`faz-08e-kaydet-kapsulu`)
**Durum:** Tamamlandı
- Ayarlar'daki Kaydet kapsülü suyun altındayken beyazdır: "Kaydet" mavi, "Kaydedildi" yeşil ikon ve metinle. Su altında değilken eski görünüm (mavi "Kaydet", buzlu camda yeşil "Kaydedildi"). Kapsül yokken de ölçülebilsin diye her zaman duran kap ölçülür.
- Not: 8d olarak denenen "seçili sekme içi boş, beyaz çerçeveli" menü görünümü beğenilmedi, uygulanmadı.
