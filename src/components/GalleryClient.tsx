"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories, type CategoryId, type Photo } from "@/data/gallery";
import { PhotoCard } from "@/components/PhotoCard";
import { PhotoModal } from "@/components/PhotoModal";
import { cn } from "@/lib/utils";

const allCategories = [{ id: "all", title: "Tout" }, ...categories] as const;

export function GalleryClient({ gallery }: { gallery: Photo[] }) {
  const params = useSearchParams();
  const initialCategory = params.get("categoria") as CategoryId | null;
  const initialLocation = params.get("lugar");
  const [category, setCategory] = useState<CategoryId | "all">(initialCategory ?? "all");
  const [location, setLocation] = useState(initialLocation ?? "all");
  const [selected, setSelected] = useState<Photo | null>(null);

  const locations = useMemo(() => {
    const entries = gallery.flatMap((photo) => photo.location ? [photo.location] : []);
    return [...new Set(entries)].sort();
  }, [gallery]);

  const photos = useMemo(() => {
    return gallery.filter((photo) => {
      const categoryMatch = category === "all" || photo.category === category;
      const locationMatch = location === "all" || photo.location === location;
      return categoryMatch && locationMatch;
    });
  }, [category, gallery, location]);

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
      <div className="mb-10 flex flex-col gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {allCategories.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setCategory(item.id as CategoryId | "all")}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition",
                category === item.id
                  ? "bg-sand text-night"
                  : "border border-white/10 text-salt/70 hover:border-sand/40 hover:text-sand"
              )}
            >
              {item.title}
            </button>
          ))}
        </div>
        <select
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          className="rounded-full border border-white/10 bg-night px-4 py-2 text-sm text-salt outline-none focus:border-sand"
          aria-label="Filtrer par lieu"
        >
          <option value="all">Tous les lieux</option>
          {locations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
