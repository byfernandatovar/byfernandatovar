import type { Route } from "./+types/precios.leon";
import { pageMeta } from "../lib/page-meta";
import { pricingImages } from "../components/pricing/pricing-images";
import PricingPage from "../components/pricing/pricing-page";

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, "leon", pricingImages.leonHero.src, { noindex: true });

export default function LeonPricing() {
  return <PricingPage location="leon" />;
}
