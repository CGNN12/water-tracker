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
	effectsSlow: spring(800, 1), // perde (scrim)
};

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
