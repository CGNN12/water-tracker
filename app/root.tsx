import { type ReactNode, useEffect } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "./app.css";
import { SplashWave } from "./components/splash-wave";
import { UpdatePill } from "./components/update-pill";
import { WaterBackground, WaterProvider } from "./components/water";
import { applyFloatSurface, readFloatSurface } from "./float-surface";

export function Layout({ children }: { children: ReactNode }) {
	return (
		<html lang="tr">
			<head>
				<meta charSet="utf-8" />
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1, interactive-widget=resizes-content"
				/>
				<meta name="theme-color" content="#f8f9ff" />
				<link rel="manifest" href="/manifest.webmanifest" />
				<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
				<link rel="apple-touch-icon" href="/apple-touch-icon-180x180.png" />
				<Meta />
				<Links />
			</head>
			<body>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	useEffect(() => applyFloatSurface(readFloatSurface()), []);

	return (
		<WaterProvider>
			<WaterBackground />
			<Outlet />
			<UpdatePill />
			<SplashWave />
		</WaterProvider>
	);
}
