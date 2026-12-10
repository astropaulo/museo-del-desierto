import { existsSync } from "node:fs";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { imageSizeFromFile } from "image-size/fromFile";
import { gallery, photoFilenameDetails, type Photo } from "@/data/gallery";
import { getOrderedPhotoFiles } from "@/data/photo-files";
import photoOrder from "@/data/photo-order.json";
import photoTexts from "@/data/photo-texts.json";
import { photoVariantPath, type PhotoVariant } from "@/data/photo-variants";
import { publicAsset } from "@/lib/public-asset";

const publicDirectory = join(process.cwd(), "public");
const directory = join(publicDirectory, "photos");
const catalogByImage = new Map(gallery.map((photo) => [photo.image, photo]));
const textsByFile: Record<string, { title?: string; caption?: string }> = photoTexts;

function optimizedPhoto(file: string, variant: PhotoVariant) {
  if (existsSync(join(publicDirectory, photoVariantPath(file, variant)))) {
    return publicAsset(`/${photoVariantPath(encodeURIComponent(file), variant)}`);
  }
}

export async function getMuseumPhotos(): Promise<Photo[]> {
  const files = await readdir(directory, { withFileTypes: true });
  const images = getOrderedPhotoFiles(files, photoOrder);

  return Promise.all(
    images.map(async (name): Promise<Photo> => {
      const image = publicAsset(`/photos/${encodeURIComponent(name)}`);
      const entry = catalogByImage.get(image);
      const { title, photographer } = photoFilenameDetails(name);
      const text = textsByFile[name];
      const dimensions = await imageSizeFromFile(join(directory, name)).catch(() => undefined);
      let aspectRatio = entry?.aspectRatio;

      if (dimensions?.width && dimensions.height) {
        const { width, height, orientation } = dimensions;
        aspectRatio = (orientation ?? 1) >= 5 ? height / width : width / height;
      }

      return {
        ...entry,
        id: entry?.id ?? `photo:${name}`,
        title: (text?.title ?? entry?.title) || title,
        caption: text?.caption ?? entry?.caption,
        photographer: entry?.photographer ?? photographer ?? "ATOQ",
        image,
        galleryImage: optimizedPhoto(name, "gallery"),
        thumbnailImage: optimizedPhoto(name, "thumbnail"),
        aspectRatio,
        featured: entry?.featured ?? true
      };
    })
  );
}

export function museumCover(file: string, placeholder: string) {
  if (!existsSync(join(directory, file))) return publicAsset(`/placeholders/${placeholder}`);
  return optimizedPhoto(file, "gallery") ?? publicAsset(`/photos/${encodeURIComponent(file)}`);
}
