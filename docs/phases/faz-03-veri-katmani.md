# Faz 3 — Veri katmanı

**Durum:** Bekliyor
**Branch:** `faz-03-veri-katmani`

## Amaç
Cihazda kalıcı veri saklama altyapısını kurmak.

## Kapsam
- Dexie veritabanı tanımı
- Su kaydı modeli: miktar (ml), zaman
- Ayarlar modeli: günlük hedef, hızlı ekleme miktarları
- Varsayılanlar: hedef 2000 ml, hızlı ekleme 200 / 330 / 500 ml
- Okuma/yazma yardımcıları ve `useLiveQuery` tabanlı hook'lar (bugünün toplamı, güne göre kayıtlar, ayarlar)

## Kapsam dışı
- Arayüz

## Bitti kriterleri
- Kayıt ekleme/silme ve ayar güncelleme çalışıyor, sayfa yenilenince veri kalıyor.
