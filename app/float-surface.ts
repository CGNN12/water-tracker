// Geçici: yüzen kapsül zemini denemesi (buzlu cam / opak tonal).
// Önizleme sayfasındaki seçici yazar, kök okur. Karar verilince kalkar.
export type FloatSurface = "glass" | "tonal";

const KEY = "su-float-surface";

export function readFloatSurface(): FloatSurface {
	try {
		return localStorage.getItem(KEY) === "tonal" ? "tonal" : "glass";
	} catch {
		return "glass";
	}
}

export function applyFloatSurface(value: FloatSurface) {
	document.documentElement.dataset.float = value;
	try {
		localStorage.setItem(KEY, value);
	} catch {}
}
