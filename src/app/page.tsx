import { ImmersiveExhibition } from "@/components/ImmersiveExhibition";
import { getMuseumPhotos, museumCover } from "@/data/museum-photos";
import { museumCovers } from "@/data/photo-variants";

export default async function Home() {
  const photos = await getMuseumPhotos();
  return <ImmersiveExhibition photos={photos} cover={museumCover(museumCovers.home, "hero.svg")} />;
}
