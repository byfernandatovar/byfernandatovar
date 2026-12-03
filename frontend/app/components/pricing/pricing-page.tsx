import { Copy, useI18n } from "../../lib/i18n";
import { ButtonLink } from "../../ui/button";
import { pricingImages } from "./pricing-images";
import "./pricing.css";

type Location = "leon" | "destino";

const locations = {
  leon: {
    label: "León", title: "Bodas en León", hero: pricingImages.leonHero, detail: pricingImages.leonDetail, portrait: pricingImages.leonClosing,
    collections: [pricingImages.leonSignature, pricingImages.leonPhotography, pricingImages.leonVideography],
    brochure: { es: "brochure-leon.pdf", en: "brochure-leon-en.pdf" }, gathering: 8000,
    prices: [[100000, 115000], [65000, 75000], [45000, 55000]],
  },
  destino: {
    label: "destino", title: "Destination Weddings", hero: pricingImages.destinationHero, detail: pricingImages.destinationDetail, portrait: pricingImages.destinationClosing,
    collections: [pricingImages.destinationSignature, pricingImages.destinationPhotography, pricingImages.destinationVideography],
    brochure: { es: "brochure-destino.pdf", en: "brochure-destino-en.pdf" }, gathering: 15000,
    prices: [[110000, 130000], [75000, 85000], [55000, 65000]],
  },
} as const;

// The supplied brochures are the source for copy, inclusions, rates and terms.
const welcome = [
  "Gracias de todo corazón por abrirme las puertas a un día tan importante en su vida y pensar en mí para poder documentar cada momento.",
  "Mi manera de fotografiar no busca los momentos perfectos, busca lo que en realidad está pasando. Los momentos reales no se planean, y poder capturarlos desde la emoción e intuición es lo que me mueve día con día.",
  "Es por eso que me gusta trabajar con libertad, observar antes que intervenir y simplemente dejar que las cosas sucedan. Lo que más busco es que ustedes pasen su día disfrutando cada segundo, que se diviertan con su gente y puedan estar presentes.",
  "Creo que las fotografías adquieren más valor con el tiempo. Hoy serán fotografías de un día increíble, después, serán una forma de volver a las personas, lugares y las emociones que formaron parte de él.",
  "Mi compromiso es acompañarlos con intención, sensibilidad y atención, para que cuando vuelvan a ver sus fotografías no solamente recuerden cómo se veía su boda, sino que puedan volver a sentir cómo fue estar ahí.",
];

const collections = [
  {
    name: "The Signature", medium: "Fotografía + Video",
    includes: ["1200 - 1500 fotografías editadas", "Video Teaser 1 - 3 min", "Video Reportaje 15 - 25 min", "Segunda Cámara foto y video", "Drone", "Entrega en Galería Digital y USB", "Impresiones"],
  },
  {
    name: "The Classic Photography", medium: "Fotografía",
    includes: ["1200 - 1500 fotografías editadas", "Segunda Cámara", "Entrega en Galería Digital y USB", "Impresiones"],
  },
  {
    name: "The Classic Videography", medium: "Video",
    includes: ["Video Teaser 1 - 3 min", "Video Reportaje 15 - 25 min", "Segunda Cámara", "Drone", "Entrega en USB"],
  },
];

const terms = [
  "Para reservar la fecha, se requiere un anticipo del 35% del monto total.",
  "Los viáticos están incluidos para cualquier destino dentro de la República Mexicana.",
  "El monto restante deberá liquidarse 15 días previos a la fecha de la boda.",
  "Se proporcionará un avance de entre 80 y 120 fotografías mediante una galería digital, dentro de los diez días hábiles siguientes a la boda.",
  "La entrega final del paquete fotográfico estará disponible a partir de los tres meses posteriores a la fecha de la boda.",
  "Una vez realizado el anticipo, no será posible solicitar su devolución.",
  "En caso de requerir factura, se añadirá el IVA correspondiente.",
];

const money = (value: number) => `$${value.toLocaleString("es-MX")}`;


export default function PricingPage({ location }: { location: Location }) {
  const { locale, t } = useI18n();
  const data = locations[location];
  const other = location === "leon" ? "destino" : "leon";
  const extras = [
    { name: "Hora extra", price: 7000 },
    { name: "Rompehielos / Civil / Tornaboda - 2 hr", price: data.gathering },
    { name: "Álbum Personalizado Impreso", price: 10000 },
    { name: "Tercer Fotógrafo / Videógrafo", price: 15000 },
  ];

  return (
    <article className="pricing-page" lang={locale}>
      <header className="pricing-hero pricing-wrap">
        <div className="pricing-hero-copy">
          <p className="pricing-eyebrow"><Copy text={"Fotografía + Video"} /></p>
          <h1><Copy text={data.title} /></h1>
          <p className="pricing-intro"><Copy text={"Cada boda es única, tiene su propia historia y su manera de suceder. Si están aquí, es porque están comenzando a imaginar cómo será contar la suya."} /></p>
          <div className="pricing-actions">
            <ButtonLink href="/contact" variant="primary"><Copy text={"Contact"} /></ButtonLink>
            <ButtonLink href="#paquetes" variant="secondary" tone="dark"><Copy text={"Ver paquetes"} /></ButtonLink>
          </div>
        </div>
        <div className="pricing-hero-images">
          <img className="pricing-hero-main" src={data.hero.src} alt={t(data.hero.alt)} width="900" height="1200" fetchPriority="high" />
          <img className="pricing-hero-detail" src={data.detail.src} alt={t(data.detail.alt)} width="400" height="500" />
        </div>
      </header>

      <section className="pricing-letter pricing-wrap" aria-labelledby="pricing-welcome">
        <h2 id="pricing-welcome"><Copy text={"Bienvenidos…"} /></h2>
        <div>
          {welcome.map(paragraph => <p key={paragraph}><Copy text={paragraph} /></p>)}
          <p className="pricing-signature"><Copy text={"Qué alegría ser parte de su historia,"} /><br /><Copy text={"con cariño, Fer."} /></p>
        </div>
      </section>

      <section id="paquetes" className="pricing-collections pricing-wrap" aria-labelledby="collections-title">
        <h2 id="collections-title"><Copy text={"Paquetes"} /></h2>
        {collections.map((collection, index) => (
          <section className="pricing-collection" key={collection.name} aria-labelledby={`collection-${index}`}>
            <div className="pricing-collection-photo"><img src={data.collections[index].src} alt={t(data.collections[index].alt)} width="700" height="900" loading="lazy" /></div>
            <div className="pricing-collection-copy">
              <h3 id={`collection-${index}`}><Copy text={collection.name} /></h3>
              {index === 0 && <p className="pricing-medium"><Copy text={collection.medium} /></p>}
              <ul>{collection.includes.map(item => <li key={item}><Copy text={item} /></li>)}</ul>
              <dl className="pricing-rates">{([10, 12] as const).map((hours, rate) => <div key={hours}><dt>{hours} <Copy text={"horas"} /></dt><dd>{money(data.prices[index][rate])}</dd></div>)}</dl>
              <ButtonLink href="/contact" variant="primary"><Copy text={"Contact"} /></ButtonLink>
            </div>
          </section>
        ))}
        <p className="pricing-currency"><Copy text={"Precios en pesos mexicanos (MXN)."} /></p>
      </section>

      <section className="pricing-extras pricing-wrap" aria-labelledby="extras-title">
        <h2 id="extras-title"><Copy text={"Extras"} /></h2>
        <dl>{extras.map(extra => <div className="pricing-extra" key={extra.name}><dt><Copy text={extra.name} /></dt><dd>{money(extra.price)}</dd></div>)}</dl>
      </section>

      <section className="pricing-reservation pricing-wrap" aria-labelledby="reservation-title">
        <div><h2 id="reservation-title"><Copy text={"Términos y condiciones"} /></h2><ButtonLink className="pricing-download" variant="secondary" tone="dark" href={`/brochures/${data.brochure[locale]}`} download><Copy text={"Descargar brochure"} /></ButtonLink></div>
        <div className="pricing-terms">{terms.map(term => <p key={term}><Copy text={term} /></p>)}</div>
      </section>

      <section className="pricing-closing" aria-labelledby="closing-title">
        <img src={data.portrait.src} alt={t(data.portrait.alt)} width="900" height="1200" loading="lazy" />
        <div className="pricing-closing-copy"><h2 id="closing-title"><Copy text={"Qué alegría ser parte"} /><br /><Copy text={"de su historia."} /></h2><div className="pricing-actions pricing-actions-centered"><ButtonLink href="/contact" variant="primary"><Copy text={"Let's talk"} /></ButtonLink><ButtonLink variant="secondary" href={`/precios/${other}`}><Copy text={other === "leon" ? "Precios León" : "Precios destino"} /></ButtonLink></div></div>
      </section>
    </article>
  );
}
