import { galleryLabels } from "../lib/locale";
import { pageMeta } from "../lib/page-meta";
import type { Route } from "./+types/portfolio.weddings";
import { CategoryGallery } from "../components/portfolio/category-gallery";
import { getPortfolioCategory, getImageUrls } from "../lib/sanity";

export function meta({ location }: Route.MetaArgs) {
  return pageMeta(location.pathname, "weddings", "/portfolio-imgs/weddings/1.webp");
}

export async function loader() {
  const category = await getPortfolioCategory("weddings");

  // Fallback to static images if Sanity data is not available
  const images = category
    ? getImageUrls(category.images)
    : Array.from({ length: 12 }, (_, i) => `/portfolio-imgs/weddings/${i + 1}.webp`);

  return {
    title: galleryLabels.weddings.title,
    subtitle: galleryLabels.weddings.subtitle,
    images,
  };
}

export default function Weddings({ loaderData }: Route.ComponentProps) {
  const { title, subtitle, images } = loaderData;

  return (
    <CategoryGallery
      title={title}
      subtitle={subtitle}
      images={images}
    />
  );
}
