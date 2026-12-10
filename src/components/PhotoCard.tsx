import { DecodedPhoto } from "@/components/DecodedPhoto";
import type { Photo } from "@/data/gallery";
import { categoryLabel } from "@/lib/utils";

type PhotoCardProps = {
  photo: Photo;
  onClick?: () => void;
};

export function PhotoCard({ photo, onClick }: PhotoCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] text-left shadow-2xl transition hover:-translate-y-1 hover:border-sand/40"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <DecodedPhoto
          src={photo.galleryImage ?? photo.image}
          alt={photo.title}
          fill
          unoptimized={Boolean(photo.galleryImage)}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-transparent" />
        <div className="absolute bottom-0 p-5">
          {photo.category && (
            <p className="mb-2 text-xs uppercase tracking-[0.25em] text-sand">
              {categoryLabel(photo.category)}
            </p>
          )}
          <h3 className="font-display text-2xl text-salt">{photo.title}</h3>
          {photo.location && <p className="mt-2 text-sm text-salt/65">{photo.location}</p>}
        </div>
      </div>
    </button>
  );
}
