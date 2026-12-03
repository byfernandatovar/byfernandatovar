import { galleryLabels } from "../lib/locale";
import { pageMeta } from "../lib/page-meta";
import type { Route } from "./+types/portfolio.portraits";
import { CategoryGallery } from "../components/portfolio/category-gallery";
import { getPortfolioCategory, getImageUrls } from "../lib/sanity";

export function meta({ location }: Route.MetaArgs) {
  return pageMeta(location.pathname, "portraits", "/portfolio-imgs/portraits/1.webp");
}

export async function loader() {
  const category = await getPortfolioCategory("portraits");

  // Fallback to static images if Sanity data is not available
  const images = category
    ? getImageUrls(category.images)
    : Array.from({ length: 12 }, (_, i) => `/portfolio-imgs/portraits/${i + 1}.webp`);

  return {
    title: galleryLabels.portraits.title,
    subtitle: galleryLabels.portraits.subtitle,
    images,
  };
}

export default function Portraits({ loaderData }: Route.ComponentProps) {
  const { title, subtitle, images } = loaderData;

  return (
    <CategoryGallery
      title={title}
      subtitle={subtitle}
      images={images}
    />
  );
}
