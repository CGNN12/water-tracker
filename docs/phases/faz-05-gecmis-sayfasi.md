# Faz 5 — Geçmiş sayfası

**Durum:** Tamamlandı
**Branch:** `faz-05-gecmis-sayfasi`

## Amaç
Geçmiş kayıtları gün gün göstermek.

## Kapsam
- Günlere ayrılmış kartlar (en yeni üstte)
- Her günün toplamı ve hedefe ulaşma durumu
- Günün kayıtları (saat ve miktar)
- Kayıt silme
- Liste ve kart animasyonları

## Kapsam dışı
- Grafik/istatistik

## Bitti kriterleri
- Geçmiş günler doğru gruplanıyor, kayıt silme toplamları güncelliyor.

## Kararlar
- Kaydı olan tüm günler (bugün dahil) tek listede, en yeni üstte; sayfalama yok.
- Kartlar kapalı gelir: gün adı ("Bugün", "Dün", "14 Ekim Çarşamba"), toplam / o günün hedefi, ilerleme çubuğu, hedefe ulaşıldıysa yeşil "Ulaşıldı" rozeti. Dokununca kayıtlar açılır.
- Günün kayıtları eskiden yeniye (saat · miktar).
- Gün silme: kart basılı tutulunca (0,5 sn) altında "Sil" kapsülü çıkar. İlk basışta kırmızıya döner ve metin "Silmek için tekrar bas" olur; ikinci basışta günün tüm kayıtları silinir. Dışarı dokununca kapanır.
- Kayıt silme: satır sola kaydırılınca alttan onay paneli açılır ("Kaydı sil?" · Vazgeç / Sil). Vazgeç'te satır yerine döner.
- Silme toplamı ve hedef durumunu hemen günceller; bugünün kaydıysa Su Ekle göstergesi de azalır.
- Boş durum: damla ikonu ve "Henüz kayıt yok".
- Temaya `--danger` (#f2546b) eklendi.

## Bileşenler
`app/components/day-card.tsx`, `entry-row.tsx`, `confirm-sheet.tsx`; sayfa `app/routes/gecmis.tsx`. `app/data/actions.ts`'e `deleteDay(day)` eklendi.
