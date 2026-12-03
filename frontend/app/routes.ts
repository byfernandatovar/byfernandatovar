import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("en?", "routes/home.tsx"),
  route("en?/about", "routes/about.tsx"),
  route("en?/contact", "routes/contact.tsx"),
  route("en?/pricing", "routes/pricing.tsx"),
  route("en?/precios/leon", "routes/precios.leon.tsx"),
  route("en?/precios/destino", "routes/precios.destino.tsx"),
  route("en?/portfolio", "routes/portfolio.tsx"),
  route("en?/portfolio/weddings", "routes/portfolio.weddings.tsx"),
  route("en?/portfolio/portraits", "routes/portfolio.portraits.tsx"),
  route("en?/portfolio/moments", "routes/portfolio.moments.tsx"),
  route("en?/portfolio/couples", "routes/portfolio.couples.tsx"),
  route("api/contact", "routes/api.contact.ts"),
] satisfies RouteConfig;
