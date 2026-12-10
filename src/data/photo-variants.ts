export const photoVariants = {
  gallery: { maxSize: 1920, quality: 95 },
  thumbnail: { maxSize: 400, quality: 85 }
} as const;

export type PhotoVariant = keyof typeof photoVariants;

export const photoVariantDirectory = "photo-variants";

export const museumCovers = {
  home: "IMG-20250712-WA0150.jpg",
  human: "mirador-persona.jpeg",
  community: "costa-grupo.jpeg"
} as const;

export function photoVariantPath(file: string, variant: PhotoVariant) {
  return `${photoVariantDirectory}/${variant}/${file}.webp`;
}
