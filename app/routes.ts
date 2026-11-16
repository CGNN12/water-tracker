import {
	index,
	layout,
	type RouteConfig,
	route,
} from "@react-router/dev/routes";

export default [
	layout("routes/layout.tsx", [
		index("routes/home.tsx"),
		route("gecmis", "routes/gecmis.tsx"),
		route("ayarlar", "routes/ayarlar.tsx"),
	]),
] satisfies RouteConfig;
