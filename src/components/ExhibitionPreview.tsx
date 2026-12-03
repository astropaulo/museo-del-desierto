"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, gallery, type CategoryId, type Photo } from "@/data/gallery";
import { PhotoCard } from "@/components/PhotoCard";
import { PhotoModal } from "@/components/PhotoModal";
import { cn } from "@/lib/utils";

const filters = [{ id: "all", title: "Tout" }, ...categories] as const;

export function ExhibitionPreview() {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [selected, setSelected] = useState<Photo | null>(null);

  const photos = useMemo(() => {
    const filtered =
      category === "all" ? gallery : gallery.filter((photo) => photo.category === category);
    return filtered.slice(0, 12);
  }, [category]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const selectedIndex = selected ? photos.findIndex((photo) => photo.id === selected.id) : -1;
  const showPrevious = () => {
    if (!photos.length) return;
    setSelected(photos[(selectedIndex - 1 + photos.length) % photos.length]);
  };
  const showNext = () => {
    if (!photos.length) return;
    setSelected(photos[(selectedIndex + 1) % photos.length]);
  };

  return (
    <>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategory(item.id as CategoryId | "all")}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm transition",
              category === item.id
                ? "bg-sand text-night"
                : "border border-white/10 text-salt/70 hover:border-sand/40 hover:text-sand"
            )}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} onClick={() => setSelected(photo)} />
        ))}
      </div>
      <PhotoModal
        photo={selected}
        photos={photos}
        onClose={() => setSelected(null)}
        onSelect={setSelected}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </>
  );
}
