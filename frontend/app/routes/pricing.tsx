import type { Route } from "./+types/pricing";
import { pageMeta } from "../lib/page-meta";
import { Copy, LocaleLink, useI18n } from "../lib/i18n";
import "../components/pricing/pricing.css";
import { pricingImages } from "../components/pricing/pricing-images";

export function meta({ location }: Route.MetaArgs) {
  return pageMeta(location.pathname, "pricing", pricingImages.leonCover.src, { noindex: true });
}

const destinations = [
  { title: "Bodas en León", href: "/precios/leon", image: pricingImages.leonCover },
  { title: "Precios Destino", href: "/precios/destino", image: pricingImages.destinationCover },
];

export default function Pricing() {
  const { locale, t } = useI18n();
  return (
    <article className="pricing-page" lang={locale}>
      <div className="pricing-index pricing-wrap">
        <h1><Copy text={"Pricing"} /></h1>
        <div className="pricing-destinations">
          {destinations.map(destination => (
            <LocaleLink className="pricing-destination" href={destination.href} key={destination.href}>
              <img src={destination.image.src} alt={t(destination.image.alt)} width="900" height="1200" fetchPriority="high" />
              <h2><Copy text={destination.title} /></h2>
            </LocaleLink>
          ))}
        </div>
      </div>
    </article>
  );
}
