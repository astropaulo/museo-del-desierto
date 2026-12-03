import { existsSync } from "node:fs";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { imageSizeFromFile } from "image-size/fromFile";
import { gallery, photoFilenameDetails, type Photo } from "@/data/gallery";
import { publicAsset } from "@/lib/public-asset";

const directory = join(process.cwd(), "public", "photos");
const catalogByImage = new Map(gallery.map((photo) => [photo.image, photo]));
const imageExtension = /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i;

export async function getMuseumPhotos(): Promise<Photo[]> {
  const files = await readdir(directory, { withFileTypes: true });
  const images = files.filter((entry) => (
    entry.isFile() && !entry.name.startsWith(".") && !/^file/i.test(entry.name) && imageExtension.test(entry.name)
  ));
  const photos = await Promise.all(
    images.map(async ({ name }): Promise<Photo> => {
      const image = publicAsset(`/photos/${encodeURIComponent(name)}`);
      const entry = catalogByImage.get(image);
      const { title, photographer } = photoFilenameDetails(name);
      const dimensions = await imageSizeFromFile(join(directory, name)).catch(() => undefined);
      let aspectRatio = entry?.aspectRatio;

      if (dimensions?.width && dimensions.height) {
        const { width, height, orientation } = dimensions;
        aspectRatio = (orientation ?? 1) >= 5 ? height / width : width / height;
      }

      return {
        ...entry,
        id: entry?.id ?? `photo:${name}`,
        title: entry?.title ?? title,
        photographer: entry?.photographer ?? photographer ?? "ATOQ",
        image,
        aspectRatio,
        featured: entry?.featured ?? true
      };
    })
  );

  for (let index = photos.length - 1; index > 0; index--) {
    const otherIndex = Math.floor(Math.random() * (index + 1));
    [photos[index], photos[otherIndex]] = [photos[otherIndex], photos[index]];
  }

  return photos;
}

export function museumCover(file: string, placeholder: string) {
  return publicAsset(existsSync(join(directory, file)) ? `/photos/${file}` : `/placeholders/${placeholder}`);
}
