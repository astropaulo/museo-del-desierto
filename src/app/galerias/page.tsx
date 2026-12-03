import { Suspense } from "react";
import { GalleryClient } from "@/components/GalleryClient";
import { SectionTitle } from "@/components/SectionTitle";
import { getMuseumPhotos } from "@/data/museum-photos";

export const metadata = {
  title: "Galeries"
};

export default async function GaleriasPage() {
  const photos = await getMuseumPhotos();
  return (
    <main className="px-4 pb-24 pt-40 sm:px-6 md:pt-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Galeries"
          title="Exposition photographique"
          text="Cinq galeries pour parcourir le désert : beauté minérale, faune, flore, présence humaine et communauté."
        />
        <Suspense fallback={<p className="text-center text-salt/60">Cargando galería...</p>}>
          <GalleryClient gallery={photos} />
        </Suspense>
      </div>
    </main>
  );
}
