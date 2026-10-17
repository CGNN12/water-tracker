import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
	plugins: [
		tailwindcss(),
		reactRouter(),
		VitePWA({
			registerType: "prompt",
			injectRegister: false,
			outDir: "build/client",
			includeManifestIcons: false,
			manifest: {
				name: "Su",
				short_name: "Su",
				description: "Günlük su takibi",
				lang: "tr",
				start_url: "/",
				scope: "/",
				display: "standalone",
				background_color: "#f5f9fc",
				theme_color: "#f5f9fc",
				icons: [
					{ src: "/pwa-192x192.png", sizes: "192x192", type: "image/png" },
					{ src: "/pwa-512x512.png", sizes: "512x512", type: "image/png" },
					{
						src: "/maskable-icon-512x512.png",
						sizes: "512x512",
						type: "image/png",
						purpose: "maskable",
					},
				],
			},
			workbox: {
				globPatterns: ["**/*.{js,css,html,svg,png}"],
				navigateFallback: "index.html",
			},
		}),
	],
});
