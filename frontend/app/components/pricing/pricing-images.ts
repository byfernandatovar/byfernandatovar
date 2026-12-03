import { createImageUrlBuilder } from "@sanity/image-url";

// Curated from the published Weddings portfolio in Sanity.
// Keep selections stable when gallery images are added or reordered.
const builder = createImageUrlBuilder({ projectId: "2b266qdi", dataset: "production" });

function portfolioPhoto(ref: string, alt: string) {
  return {
    src: builder.image({ asset: { _ref: ref } }).width(1200).fit("max").auto("format").quality(85).url(),
    alt,
  };
}

export const pricingImages = {
  leonCover: portfolioPhoto("image-c46ddefcaf186bcf62ea436ce0f43148b4a557ad-1300x1950-jpg", "Los novios caminando frente a una hacienda"),
  destinationCover: portfolioPhoto("image-b83b61f11a0f0fe74d556c7d6efc1405dddc5ea6-1300x1950-jpg", "Una pareja de novios frente a una fuente y un edificio histórico"),
  leonHero: portfolioPhoto("image-e1523988e00c11b559679d53f029dbb926dc511d-1300x1950-jpg", "Los novios juntos en el patio de una hacienda"),
  leonDetail: portfolioPhoto("image-01e4974511ba24e1db4bc00ef4a796db1382cf87-1333x2000-jpg", "Detalle del perfume y los accesorios de la novia"),
  leonClosing: portfolioPhoto("image-b4bbf243958547551b5b69fb88118752d422b379-1333x2000-jpg", "Retrato de una novia con velo y vestido de encaje"),
  destinationHero: portfolioPhoto("image-e6e4de756515369397fc5abebff744380d82e804-1333x2000-jpg", "Una pareja de novios abrazada frente al Louvre en París"),
  destinationDetail: portfolioPhoto("image-bed32ceda36bfb863fe552dce7c71962620855a2-1300x1950-jpg", "Montaje de recepción con telas y lámparas colgantes"),
  destinationClosing: portfolioPhoto("image-60aa7b8e20330af59bf5e635b9207249abf85bad-1300x867-jpg", "Una novia junto a una ventana con luz cálida"),
  leonSignature: portfolioPhoto("image-81168663e628d52117c7b5be25e3822ccf8c4705-1333x2000-jpg", "Los novios abrazados en un retrato en blanco y negro"),
  leonPhotography: portfolioPhoto("image-04253d929c0509e12e74012bac1423256a93361d-1300x1950-jpg", "Una pareja de novios besándose a contraluz"),
  leonVideography: portfolioPhoto("image-ba66b16d97d9582e5d426a4e75241715bd69a281-1333x2000-jpg", "Los novios bailando bajo las luces de la noche"),
  destinationSignature: portfolioPhoto("image-f9ada196dee7ec5c874655021c0b8f45b8d8b55d-1300x867-jpg", "Los novios tomados de la mano al aire libre"),
  destinationPhotography: portfolioPhoto("image-69853bfb8b8c7ae7441028dd47ce7e8068d85900-1300x1950-jpg", "Los novios caminando por un sendero entre árboles"),
  destinationVideography: portfolioPhoto("image-b656d68221039afb1608a9070a0f41bfed4f5459-1300x1950-jpg", "Mesa de recepción bajo un arco de flores y follaje"),
};
