import { ImmersiveExhibition } from "@/components/ImmersiveExhibition";
import { getMuseumPhotos, museumCover } from "@/data/museum-photos";

export default async function Home() {
  const photos = await getMuseumPhotos();
  return <ImmersiveExhibition photos={photos} cover={museumCover("IMG-20250712-WA0150.jpg", "hero.svg")} />;
}
