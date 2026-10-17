import type { Config } from "@react-router/dev/config";
import type { VitePluginPWAAPI } from "vite-plugin-pwa";

export default {
	ssr: false,
	// SPA index.html, vite-plugin-pwa'nın service worker'ı ürettiği andan sonra
	// oluşuyor; service worker'ı index.html önbelleğe girsin diye burada yeniden üret.
	async buildEnd({ viteConfig }) {
		const pwa = viteConfig.plugins.find((p) => p.name === "vite-plugin-pwa");
		await (pwa?.api as VitePluginPWAAPI | undefined)?.generateSW();
	},
} satisfies Config;
