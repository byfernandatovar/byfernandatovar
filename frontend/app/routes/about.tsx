import { pageMeta } from "../lib/page-meta";
import type { Route } from "./+types/about";
import AboutUsSection from "../components/about/about-section";
import AboutCta from "../components/about/about-cta";

export function meta({ location }: Route.MetaArgs) {
  return pageMeta(location.pathname, "about", "/about-img.webp");
}

export default function About() {
  return (
    <div className="w-full">
      <section className="w-full">
        <AboutUsSection />
      </section>
      <section className="w-full">
        <AboutCta />
      </section>
    </div>
  );
}

