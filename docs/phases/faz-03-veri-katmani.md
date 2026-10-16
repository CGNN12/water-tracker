# Faz 3 — Veri katmanı

**Durum:** Tamamlandı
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

## Kararlar
- Gün sınırı 03:00: 00:00–02:59 arası kayıtlar önceki güne sayılır (`app/data/day.ts`).
- Hedefe ulaşma, o günkü hedefe göre hesaplanır. Hedef değişiklikleri `goals` tablosunda gün bazında saklanır; yeni hedef bugünden itibaren geçerlidir.
- Hızlı ekleme kapsül sayısı değişken, 1–5 arası.
- Paketler: `dexie`, `dexie-react-hooks`.

## API (`app/data/`)
- `actions.ts`: `addEntry(ml)` (id döndürür, geri al için), `deleteEntry(id)`, `setDailyGoal(ml)`, `setQuickAmounts(list)`
- `hooks.ts`: `useSettings()` → `{ dailyGoal, quickAmounts }`, `useToday()` ve `useHistory()` → `DaySummary` (`day, entries, total, goal, reached`). `useHistory` en yeni günü üstte verir; bir günün kayıtları eskiden yeniye sıralıdır. Hook'lar yüklenirken `undefined` döner.
