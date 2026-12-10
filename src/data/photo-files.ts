import type { Dirent } from "node:fs";

const imageExtension = /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i;

export function getOrderedPhotoFiles(entries: Dirent[], order: string[]) {
  const available = new Set(entries
    .filter((entry) => (
      entry.isFile() && !entry.name.startsWith(".") && !/^file|no_/i.test(entry.name) && imageExtension.test(entry.name)
    ))
    .map((entry) => entry.name));

  return [...new Set(order)].filter((file) => available.has(file));
}
