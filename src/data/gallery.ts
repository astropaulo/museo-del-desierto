import { publicAsset } from "@/lib/public-asset";

export type CategoryId = "desert" | "fauna" | "flora" | "human" | "community";

export type Photo = {
  id: string;
  title: string;
  category?: CategoryId;
  location?: string;
  date?: string;
  photographer: string;
  caption?: string;
  description?: string;
  story?: string;
  feeling?: string;
  altitude?: string;
  species?: string;
  tags?: string[];
  image: string;
  galleryImage?: string;
  thumbnailImage?: string;
  aspectRatio?: number;
  featured: boolean;
};

export type Category = {
  id: CategoryId;
  title: string;
  text: string;
  image: string;
  href: string;
};

export type ChapterId = "immensity" | "life" | "presence" | "together";

export type Chapter = {
  id: ChapterId;
  number: string;
  title: string;
  text: string;
  categories: CategoryId[];
};

type PhotoSeed = {
  file: string;
  title?: string;
  location?: string;
  category?: CategoryId;
  photographer?: string;
  caption?: string;
  featured?: boolean;
  aspectRatio?: number;
};

const photographerAliases = new Map([
  ["fabian", "Fabian"],
  ["ruben", "Ruben"],
  ["ruben daniel", "Ruben"],
  ["beliss", "Beliss"],
  ["beliss jaron", "Beliss"],
  ["maria jose", "Cote"],
  ["maria jose benbow san martin", "Cote"],
  ["coraima", "Coraima"],
  ["coraima lagos", "Coraima"],
  ["k'd sternkzvej", "Daniela"],
  ["luischep", "Luis"]
]);

function displayPhotographer(credit: string) {
  const key = credit.trim()
    .replace(/\s*\(\d+\)$/, "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/’/g, "'")
    .toLowerCase();
  return photographerAliases.get(key) ?? credit;
}

const categoryMeta: Record<CategoryId, { title: string; description: string; feeling: string; tags: string[] }> = {
  desert: {
    title: "Territorio",
    description: "Una imagen del desierto: luz, relieve, distancia y silencio.",
    feeling: "El paisaje se abre sin explicar nada, solo pide tiempo.",
    tags: ["territorio", "luz", "desierto"]
  },
  fauna: {
    title: "Vida improbable",
    description: "Una presencia viva dentro de una superficie amplia.",
    feeling: "La vida aparece como una señal delicada.",
    tags: ["vida", "adaptacion", "altiplano"]
  },
  flora: {
    title: "Resistencia",
    description: "Texturas y vida discreta en el territorio.",
    feeling: "Lo mínimo también sostiene belleza.",
    tags: ["flora", "resistencia", "detalle"]
  },
  human: {
    title: "Presencia humana",
    description: "Personas frente a una escala mayor que ellas.",
    feeling: "No se trata de conquistar el paisaje, sino de detenerse frente a él.",
    tags: ["escala", "presencia", "contemplacion"]
  },
  community: {
    title: "Caminar juntos",
    description: "Una salida compartida en el borde del desierto.",
    feeling: "La belleza se vuelve más intensa cuando se comparte.",
    tags: ["comunidad", "viaje", "memoria"]
  }
};

function makePhotos(category: CategoryId, seeds: PhotoSeed[]) {
  return seeds.map((seed, index): Photo => {
    const meta = categoryMeta[seed.category ?? category];
    const number = String(index + 1).padStart(2, "0");

    return {
      id: `${seed.category ?? category}-${number}`,
      title: seed.title ?? `${meta.title} ${number}`,
      category: seed.category ?? category,
      location: seed.location ?? "Norte de Chile",
      date: "2026",
      photographer: seed.photographer ? displayPhotographer(seed.photographer) : photoFilenameDetails(seed.file).photographer ?? "ATOQ",
      caption: seed.caption,
      description: meta.description,
      feeling: meta.feeling,
      image: publicAsset(`/photos/${encodeURIComponent(seed.file)}`),
      aspectRatio: seed.aspectRatio,
      featured: seed.featured ?? true,
      tags: meta.tags
    };
  });
}

const desertPhotos = makePhotos("desert", [
  { file: "IMG-20250712-WA0150.jpg", title: "Horizonte abierto", location: "Norte de Chile", aspectRatio: 5120 / 2001 },
  { file: "desert-landscape-01.jpeg", title: "Cielo mineral", location: "Región de Antofagasta", aspectRatio: 16 / 9 },
  { file: "desert-landscape-02.jpeg", title: "Sobre las nubes", location: "Altiplano", aspectRatio: 16 / 9 },
  { file: "desert-landscape-03.jpeg", title: "Ocaso del norte", location: "Región de Antofagasta", aspectRatio: 16 / 9 },
  { file: "desert-portrait-01.jpeg", title: "Mirar el territorio", location: "Región de Antofagasta", aspectRatio: 3 / 4 },
  { file: "desert-portrait-02.jpeg", title: "Vida distante", location: "Altiplano", aspectRatio: 3 / 4 },
  { file: "desert-portrait-03.jpeg", title: "Noche del desierto", location: "Desierto de Atacama", aspectRatio: 9 / 16 },
  { file: "desert-portrait-04.jpeg", title: "Cielo encendido", location: "Región de Antofagasta", aspectRatio: 9 / 16 },
  { file: "portada.jpeg", title: "Portada del desierto", location: "Norte de Chile", featured: false, aspectRatio: 3 / 4 }
]);

const humanPhotos = makePhotos("human", [
  { file: "human-landscape-01.jpeg", title: "Presencia mínima", location: "Región de Antofagasta" },
  { file: "portada2.jpg", title: "Portada 2", location: "Norte de Chile", featured: false },
  { file: "cerros-grupo.jpeg", title: "Grupo en los cerros", location: "Norte de Chile", aspectRatio: 16 / 9 },
  { file: "cumbre-humana.jpeg", title: "Cumbre humana", location: "Norte de Chile", aspectRatio: 3 / 4 },
  { file: "mirador-persona.jpeg", title: "Mirador", location: "Norte de Chile", aspectRatio: 3 / 4 },
  { file: "retrato-costa.jpeg", title: "Retrato en la costa", location: "Morro Moreno", aspectRatio: 3 / 4 },
  { file: "silueta-roca.jpeg", title: "Silueta en la roca", location: "Morro Moreno", aspectRatio: 3 / 4 },
  { file: "20250525_163751.jpg", title: "Caminar para mirar", location: "Norte de Chile", aspectRatio: 3 / 4 },
  { file: "20250525_163806.jpg", title: "Pausa en ruta", location: "Norte de Chile", aspectRatio: 3 / 4 },
  { file: "IMG-20250518-WA0169.jpg", title: "Escala humana", location: "Norte de Chile" },
  { file: "IMG-20250519-WA0021.jpg", title: "Borde del paisaje", location: "Norte de Chile", aspectRatio: 16 / 9 },
  { file: "IMG-20250706-WA0156.jpg", title: "Frente al territorio", location: "Norte de Chile" },
  { file: "IMG-20250707-WA0027.jpg", title: "Paso en altura", location: "Norte de Chile", aspectRatio: 3 / 4 },
  { file: "IMG-20250712-WA0192.jpg", title: "Mirada abierta", location: "Norte de Chile" },
  { file: "human-portrait-01.jpg", title: "Retrato de ruta", location: "Norte de Chile", aspectRatio: 3 / 4 }
]);

const communityPhotos = makePhotos("community", [
  { file: "costa-grupo.jpeg", title: "Caminar juntos", location: "Morro Moreno", aspectRatio: 16 / 9 },
  { file: "dunas-grupo.jpeg", title: "Comunidad en las dunas", location: "Morro Moreno" },
  { file: "pareja-desierto.jpeg", title: "Compañía", location: "Morro Moreno", aspectRatio: 3 / 4 },
  { file: "20250510_174828.jpg", title: "Salida compartida", location: "Norte de Chile", aspectRatio: 3 / 4 },
  { file: "20250601_141029.jpg", title: "Encuentro", location: "Norte de Chile" },
  { file: "20250615_134030.jpg", title: "Grupo en ruta", location: "Norte de Chile" },
  { file: "20250706_180256.jpg", title: "Memoria del viaje", location: "Norte de Chile" },
  { file: "IMG-20250518-WA0186.jpg", title: "Comunidad 01", location: "Norte de Chile", aspectRatio: 3 / 4 },
  { file: "IMG-20250518-WA0225.jpg", title: "Comunidad 02", location: "Norte de Chile", aspectRatio: 16 / 9 },
  { file: "IMG-20250609-WA0103.jpg", title: "Comunidad 03", location: "Norte de Chile", aspectRatio: 3 / 2 },
  { file: "IMG-20250614-WA0017.jpg", title: "Comunidad 04", location: "Norte de Chile" },
  { file: "IMG-20250620-WA0075.jpg", title: "Comunidad 05", location: "Norte de Chile", aspectRatio: 3 / 4 },
  { file: "IMG-20250629-WA0390.jpg", title: "Comunidad 06", location: "Norte de Chile", aspectRatio: 3 / 4 },
  { file: "IMG-20250706-WA0033.jpg", title: "Comunidad 07", location: "Norte de Chile" }
]);

const lifePhotos = makePhotos("fauna", [
  { file: "fauna-flora-01.jpeg", category: "fauna", title: "Vida improbable", location: "Altiplano", aspectRatio: 9 / 16 },
  { file: "fauna-flora-02.jpeg", category: "flora", title: "Resistencia", location: "Altiplano", aspectRatio: 9 / 16 }
]);

export const gallery: Photo[] = [...desertPhotos, ...humanPhotos, ...communityPhotos, ...lifePhotos];

export function photoFilenameDetails(file: string) {
  const stem = file.slice(0, file.lastIndexOf("."));
  const [title, ...credit] = stem.split(" - ");
  const photographer = credit.join(" - ").trim();
  return { title, photographer: photographer ? displayPhotographer(photographer) : undefined };
}

export const categories: Category[] = [
  {
    id: "desert",
    title: "Territorio",
    text: "El desierto no está vacío. Está lleno de silencio, luz, formas, tiempo y memoria.",
    image: desertPhotos[0].image,
    href: "/galerias?categoria=desert"
  },
  {
    id: "fauna",
    title: "Fauna",
    text: "La vida aparece donde parece imposible. Silenciosa, resistente y perfectamente adaptada.",
    image: lifePhotos[0].image,
    href: "/galerias?categoria=fauna"
  },
  {
    id: "flora",
    title: "Flora",
    text: "Pequeña, discreta y persistente: la flora del desierto revela otra escala de belleza.",
    image: lifePhotos[1].image,
    href: "/galerias?categoria=flora"
  },
  {
    id: "human",
    title: "Presencia humana",
    text: "Venimos a mirar el paisaje, pero también a reconocernos dentro de él.",
    image: humanPhotos[0].image,
    href: "/galerias?categoria=human"
  },
  {
    id: "community",
    title: "Comunidad",
    text: "La belleza se vuelve más intensa cuando se comparte.",
    image: communityPhotos[0].image,
    href: "/galerias?categoria=community"
  }
];

export const chapters: Chapter[] = [
  {
    id: "immensity",
    number: "I",
    title: "La inmensidad",
    text: "Relieves, volcanes, salares, luz y cielo: el territorio existe antes de toda presencia humana.",
    categories: ["desert"]
  },
  {
    id: "life",
    number: "II",
    title: "La vida improbable",
    text: "Animales, plantas y rastros revelan una vida discreta, adaptada y frágil.",
    categories: ["fauna", "flora"]
  },
  {
    id: "presence",
    number: "III",
    title: "Nuestra pequeña presencia",
    text: "La figura humana aparece como escala, pausa, esfuerzo y humildad frente al paisaje.",
    categories: ["human"]
  },
  {
    id: "together",
    number: "IV",
    title: "Caminar juntos",
    text: "El viaje se vuelve comunidad: ayuda, risa, cansancio, campamento y memoria compartida.",
    categories: ["community"]
  }
];

export function getCategory(category: CategoryId) {
  return categories.find((item) => item.id === category);
}

export function getPhotoChapter(photo: Photo) {
  const category = photo.category;
  return (category && chapters.find((chapter) => chapter.categories.includes(category))) || chapters[0];
}

export function getPhotoStory(photo: Photo) {
  if (photo.story) return photo.story;

  const categoryStories: Record<CategoryId, string> = {
    desert:
      "Esta imagen pertenece a la primera selección provisional del Museo del Desierto. Por ahora privilegiamos el territorio: luz, escala, horizonte y silencio.",
    fauna:
      "La vida aparece de forma discreta, como una presencia que obliga a mirar con más atención.",
    flora:
      "La vegetación del desierto no busca imponerse. Su belleza está en la resistencia y en la escala mínima.",
    human:
      "La presencia humana funciona como medida, no como protagonista. El paisaje sigue siendo mayor.",
    community:
      "La salida se transforma en experiencia compartida cuando el paisaje también se vuelve memoria común."
  };

  return photo.category ? categoryStories[photo.category] : photo.description ?? "";
}

export function getPhotoTags(photo: Photo) {
  if (photo.tags?.length) return photo.tags;

  return photo.category ? categoryMeta[photo.category].tags : [];
}
