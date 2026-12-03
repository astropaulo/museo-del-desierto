import { CategoryId, getCategory } from "@/data/gallery";

export function categoryLabel(category: CategoryId) {
  return getCategory(category)?.title ?? category;
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
