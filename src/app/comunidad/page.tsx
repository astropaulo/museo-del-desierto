import Image from "next/image";
import Link from "next/link";
import { Compass, Flame, ShieldCheck, Users } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { museumCover } from "@/data/museum-photos";
import { museumCovers } from "@/data/photo-variants";

export const metadata = {
  title: "Comunidad"
};

const blocks = [
  { title: "Aventuras compartidas", icon: Compass, text: "Rutas, cumbres y pausas que se vuelven parte de una memoria común." },
  { title: "Respeto por el entorno", icon: Flame, text: "Caminar con atención, sin convertir el paisaje en consumo rápido." },
  { title: "Seguridad y preparación", icon: ShieldCheck, text: "La montaña exige criterio, planificación y cuidado colectivo." },
  { title: "Memoria colectiva", icon: Users, text: "Cada salida suma relatos, fotografías y aprendizajes para la comunidad." }
];

export default function CommunityPage() {
  return (
    <main className="px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="ATOQ"
          title="Comunidad y aventura"
          text="ATOQ es una comunidad para caminar, descubrir y compartir el norte de Chile con respeto."
        />
        <div className="relative mb-10 aspect-[16/7] overflow-hidden rounded-lg border border-white/10">
          <Image src={museumCover(museumCovers.community, "community.svg")} alt="Comunidad ATOQ" fill unoptimized className="object-cover" />
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {blocks.map((block) => {
            const Icon = block.icon;
            return (
              <article key={block.title} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                <Icon className="text-sand" size={26} />
                <h2 className="mt-5 font-display text-3xl text-salt">{block.title}</h2>
                <p className="mt-3 text-sm leading-6 text-salt/68">{block.text}</p>
              </article>
            );
          })}
        </div>
        <Link href="https://www.instagram.com/atoq_expediciones/" target="_blank" className="mt-10 inline-flex rounded-full bg-sand px-6 py-3 font-medium text-night">
          Quiero participar
        </Link>
      </div>
    </main>
  );
}
