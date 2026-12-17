import type { Route } from "./+types/precios.destino";
import { pageMeta } from "../lib/page-meta";
import { pricingImages } from "../components/pricing/pricing-images";
import PricingPage from "../components/pricing/pricing-page";

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta(location.pathname, "destino", pricingImages.destinationHero.src, { noindex: true });

export default function DestinationPricing() {
  return <PricingPage location="destino" />;
}
