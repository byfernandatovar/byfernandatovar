import { pageMeta } from "../lib/page-meta";
import type { Route } from "./+types/contact";
import ContactSection from "../components/contact/contact-section";

export function meta({ location }: Route.MetaArgs) {
  return pageMeta(location.pathname, "contact", "/contact-bg.webp");
}

export default function Contact() {
  return (
    <div className="w-full">
      <section className="w-full">
        <ContactSection />
      </section>
    </div>
  );
}

