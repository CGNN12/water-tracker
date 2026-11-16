// Su hareket token'ları — M3 Expressive yayları. Ayrıntı: docs/gorunum.md
// Bileşenler yay değerlerini elle yazmaz, buradan alır.

// M3 yayı: stiffness + damping ratio. Motion'ın damping'ine çeviri:
// damping = oran × 2 × √(stiffness × kütle), kütle 1.
function spring(stiffness: number, dampingRatio: number) {
	return {
		type: "spring" as const,
		stiffness,
		damping: dampingRatio * 2 * Math.sqrt(stiffness),
		mass: 1,
	};
}

export const springs = {
	// Konum, boyut, şekil: hafif seker
	spatialFast: spring(800, 0.6), // basma tepkisi, küçük öğeler, şekil
	spatialDefault: spring(380, 0.8), // sekme göstergesi, kapsül giriş/çıkış
	spatialSlow: spring(200, 0.8), // alttan açılan ekran, sayfa geçişi
	// Renk, opaklık: sekmez
	effectsFast: spring(3800, 1),
	effectsDefault: spring(1600, 1),
	effectsSlow: spring(800, 1), // perde (scrim), alt menü girişi
	// Gösterge sayacı ve su seviyesi: kendi yavaş yayları, sekmez
	counter: { type: "spring" as const, stiffness: 90, damping: 20, mass: 1 },
	waterLevel: { type: "spring" as const, stiffness: 45, damping: 14, mass: 1 },
};

// Giriş/çıkış: konum ve ölçek hafif seker, opaklık sekmez.
export const enter = {
	...springs.spatialDefault,
	opacity: springs.effectsDefault,
};

// Sayfa geçişi
export const pageTransition = {
	...springs.spatialSlow,
	opacity: springs.effectsDefault,
};

// Liste sırası gecikmesi (sn) ve gecikmenin büyüdüğü en fazla öğe sayısı
export const stagger = { step: 0.05, max: 8 };
export const staggerDelay = (index: number) =>
	Math.min(index, stagger.max) * stagger.step;

// Süreye bağlı animasyonlar: yaya çevrilmez (sn, cubic-bezier)
export const durations = {
	// Açılış dalgası: dolma, damla solması, bugünkü seviyeye çekilme, katman solması
	splash: {
		fill: { duration: 1.2, ease: [0.45, 0, 0.25, 1] },
		drop: { duration: 0.15 },
		recede: { duration: 0.9, ease: [0.65, 0, 0.35, 1] },
		fade: { duration: 0.45, ease: "easeInOut" },
	},
	// Hedefe ulaşınca göstergenin kıpırtısı (anahtar kareler)
	celebrate: { duration: 0.7, ease: "easeOut" },
} as const;

// theme.css şekil ölçeğiyle aynı (px)
export const shapes = {
	xs: 4,
	sm: 8,
	md: 12,
	lg: 16,
	xl: 28,
	full: 9999,
};

// Basma tepkisi: yalnızca şekil değişimi, ölçek yok.
// Hap → basılı köşe. Yumuşak geçiş için hap yarıçapı 9999 değil
// yükseklik / 2 olarak verilir (pillRadius).
export const press = {
	radius: shapes.md,
	radiusLarge: shapes.lg,
	transition: springs.spatialFast,
};

export const pillRadius = (height: number) => height / 2;

// Basılı durum katmanı: üstündeki `on-*` renginin %10'u
export const statePressedOpacity = 0.1;

// Basılı köşe animasyonu için bileşen yükseklikleri (px).
// md = touch-min. icon: ikon butonunun görünür dairesi (dokunma alanı touch-min).
// value: Ayarlar'daki büyük değer alanı (günlük hedef).
export const controlHeights = {
	md: 48,
	lg: 56,
	icon: 40,
	value: 64,
};
