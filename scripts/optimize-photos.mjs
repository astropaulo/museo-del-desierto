import { randomUUID } from "node:crypto";
import { mkdir, readFile, readdir, rename, stat, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { getOrderedPhotoFiles } from "../src/data/photo-files.ts";
import { museumCovers, photoVariantDirectory, photoVariantPath, photoVariants } from "../src/data/photo-variants.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const publicDirectory = join(root, "public");
const sourceDirectory = join(publicDirectory, "photos");
const outputDirectory = join(publicDirectory, photoVariantDirectory);
const variants = Object.keys(photoVariants);
const concurrency = 4;

const order = JSON.parse(await readFile(join(root, "src/data/photo-order.json"), "utf8"));
const entries = await readdir(sourceDirectory, { withFileTypes: true });
const exhibition = new Set(getOrderedPhotoFiles(entries, order));
const missing = [...new Set(order)].filter((file) => !exhibition.has(file));
if (missing.length) throw new Error(`Faltan fotografías de la exposición:\n${missing.join("\n")}`);

const covers = getOrderedPhotoFiles(entries, Object.values(museumCovers));
const photos = [...new Set([...exhibition, ...covers])];
const expected = { gallery: new Set(photos), thumbnail: exhibition };
const configurationTime = Math.max(...(await Promise.all([
  stat(fileURLToPath(import.meta.url)),
  stat(join(root, "src/data/photo-variants.ts")),
  stat(join(root, "package-lock.json"))
])).map(({ mtimeMs }) => mtimeMs));

await Promise.all(variants.map((variant) => mkdir(join(outputDirectory, variant), { recursive: true })));

function verifyVariant(metadata, original, maxSize, file) {
  const { width, height } = original.autoOrient;
  const scale = Math.min(1, maxSize / Math.max(width, height));
  if (metadata.format !== "webp" || metadata.orientation > 1
    || Math.max(metadata.width, metadata.height) !== Math.min(maxSize, Math.max(width, height))
    || metadata.width > width || metadata.height > height
    || Math.abs(metadata.width - width * scale) > 1
    || Math.abs(metadata.height - height * scale) > 1) {
    throw new Error(`Dimensiones u orientación incorrectas en ${file}`);
  }
  if (original.icc && original.space !== "cmyk" && !metadata.icc?.equals(original.icc)) {
    throw new Error(`Perfil ICC distinto del original en ${file}`);
  }
}

async function writeVariant(file, variant, input, original, sourceTime) {
  const relativePath = photoVariantPath(file, variant);
  const destination = join(publicDirectory, relativePath);
  const { maxSize, quality } = photoVariants[variant];
  const existing = await stat(destination).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });

  if (existing?.mtimeMs >= Math.max(sourceTime, configurationTime)) {
    try {
      verifyVariant(await sharp(destination).metadata(), original, maxSize, relativePath);
      return existing.size;
    } catch {
      // Regenerate an invalid cached derivative from its original.
    }
  }

  const oriented = sharp(input).autoOrient().resize({
    width: maxSize,
    height: maxSize,
    fit: "inside",
    withoutEnlargement: true,
    fastShrinkOnLoad: false
  });
  const colorManaged = original.space === "cmyk" ? oriented.withIccProfile("srgb") : oriented.keepIccProfile();
  const webp = await colorManaged.webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
  verifyVariant(await sharp(webp).metadata(), original, maxSize, relativePath);

  const temporary = `${destination}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, webp);
    await rename(temporary, destination);
  } finally {
    await unlink(temporary).catch((error) => {
      if (error.code !== "ENOENT") throw error;
    });
  }
  return webp.length;
}

async function convertPhoto(file) {
  try {
    const path = join(sourceDirectory, file);
    const [{ mtimeMs }, input] = await Promise.all([stat(path), readFile(path)]);
    const original = await sharp(input).metadata();
    const gallery = await writeVariant(file, "gallery", input, original, mtimeMs);
    const thumbnail = exhibition.has(file) ? await writeVariant(file, "thumbnail", input, original, mtimeMs) : 0;
    return { original: input.length, gallery, thumbnail };
  } catch (error) {
    throw new Error(`No se pudo optimizar ${file}`, { cause: error });
  }
}

const totals = { original: 0, gallery: 0, thumbnail: 0, extraCovers: 0 };
for (let offset = 0; offset < photos.length; offset += concurrency) {
  const batch = photos.slice(offset, offset + concurrency);
  const sizes = await Promise.all(batch.map(convertPhoto));
  sizes.forEach(({ original, gallery, thumbnail }, index) => {
    if (exhibition.has(batch[index])) {
      totals.original += original;
      totals.gallery += gallery;
      totals.thumbnail += thumbnail;
    } else {
      totals.extraCovers += gallery;
    }
  });
}

for (const variant of variants) {
  const directory = join(outputDirectory, variant);
  const filenames = new Set([...expected[variant]].map((file) => `${file}.webp`));
  const cached = await readdir(directory, { withFileTypes: true });
  await Promise.all(cached
    .filter((entry) => entry.isFile() && entry.name.endsWith(".webp") && !filenames.has(entry.name))
    .map(({ name }) => unlink(join(directory, name))));
}

console.log(JSON.stringify({ photos: exhibition.size, bytes: totals }));
