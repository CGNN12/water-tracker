# Faz 6 — Ayarlar sayfası

**Durum:** Tamamlandı
**Branch:** `faz-06-ayarlar-sayfasi`

## Amaç
Günlük hedefi ve hızlı ekleme miktarlarını düzenlenebilir yapmak.

## Kapsam
- Günlük hedef düzenleme
- Hızlı ekleme miktarlarını düzenleme

## Kapsam dışı
- Tema ayarı, bildirim

## Bitti kriterleri
- Değişiklikler kalıcı ve Su Ekle sayfasına anında yansıyor.

## Kararlar
- Hedef yalnızca elle girilir (adım/stepper yok): hedef kartına dokununca alttan panel açılır. Sınır 1–9999 ml (en fazla 4 hane). Yeni hedef bugünden itibaren geçerlidir.
- Hızlı ekleme kapsülleri her zaman küçükten büyüğe sıralıdır. Kapsüle dokununca aynı panel açılır: miktarı değiştir ya da sil (tek kapsül kaldıysa silme pasif). 5'ten az kapsül varsa "+ Ekle" kapsülü görünür. Sınır 1–9999 ml; aynı miktar ikinci kez girilemez ("Bu miktar zaten var").
- Değişiklikler taslakta tutulur, Kaydet düğmesiyle kaydedilir. Taslak kayıtlıdan farklıysa navigasyonun üstünde yüzen "Kaydet" kapsülü çıkar; basınca kısa süre "Kaydedildi" gösterip kaybolur.
- Kaydedilmemiş değişiklikle başka sayfaya geçilmek istenirse (`useBlocker`) onay paneli açılır: "Değişiklikler kaydedilmedi" · Vazgeç / Kaydetmeden çık.
- Varsayılana dönme yok.

## Bileşenler
`app/components/amount-sheet.tsx` (miktar düzenleme paneli), `save-pill.tsx`; sayfa `app/routes/ayarlar.tsx`. Onay paneli için Faz 5'teki `confirm-sheet.tsx` kullanıldı.
