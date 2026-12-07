import { existsSync } from "node:fs";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { imageSizeFromFile } from "image-size/fromFile";
import { gallery, photoFilenameDetails, type Photo } from "@/data/gallery";
import photoOrder from "@/data/photo-order.json";
import { publicAsset } from "@/lib/public-asset";

const directory = join(process.cwd(), "public", "photos");
const catalogByImage = new Map(gallery.map((photo) => [photo.image, photo]));
const imageExtension = /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i;
const orderByName = new Map(photoOrder.map((file, index) => [file, index]));

export async function getMuseumPhotos(): Promise<Photo[]> {
  const files = await readdir(directory, { withFileTypes: true });
  const images = files
    .filter((entry) => (
      entry.isFile() && !entry.name.startsWith(".") && !/^file|no_/i.test(entry.name) && imageExtension.test(entry.name)
    ))
    .sort((a, b) => {
      const rankA = orderByName.get(a.name) ?? photoOrder.length;
      const rankB = orderByName.get(b.name) ?? photoOrder.length;
      return rankA - rankB || a.name.localeCompare(b.name);
    });

  return Promise.all(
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
}

export function museumCover(file: string, placeholder: string) {
  return publicAsset(existsSync(join(directory, file)) ? `/photos/${file}` : `/placeholders/${placeholder}`);
}
