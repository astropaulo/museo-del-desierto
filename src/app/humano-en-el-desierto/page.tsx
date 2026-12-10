import Image from "next/image";
import Link from "next/link";
import { museumCover } from "@/data/museum-photos";
import { museumCovers } from "@/data/photo-variants";

export const metadata = {
  title: "El Humano en el Desierto"
};

const texts = [
  "Somos pequeños frente al paisaje, pero esa pequeñez no nos borra: nos ubica.",
  "El desierto nos recuerda que contemplar también es una forma de pertenecer.",
  "La aventura no consiste solo en llegar a una cumbre, sino en aprender a mirar."
];

export default function HumanPage() {
  return (
    <main>
      <section className="relative min-h-[92vh] overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <Image src={museumCover(museumCovers.human, "human.svg")} alt="" fill priority unoptimized className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/25" />
        <div className="relative mx-auto flex min-h-[72vh] max-w-5xl flex-col justify-end">
          <p className="text-xs uppercase tracking-[0.34em] text-ember">Ensayo visual</p>
          <h1 className="mt-5 max-w-4xl font-display text-6xl leading-none text-salt sm:text-7xl">
            El Humano en el Desierto
          </h1>
        </div>
      </section>
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-16">
          {texts.map((text) => (
            <blockquote key={text} className="border-l border-sand/40 pl-7 font-display text-4xl leading-tight text-salt sm:text-5xl">
              {text}
            </blockquote>
          ))}
          <p className="max-w-2xl text-lg leading-8 text-salt/70">
            En esta mirada, la persona no ocupa el centro del mundo. Aparece como escala, testigo y memoria de una experiencia compartida con el paisaje.
          </p>
          <Link href="/galerias?categoria=human" className="inline-flex rounded-full bg-sand px-6 py-3 font-medium text-night">
            ver fotografías
          </Link>
        </div>
      </section>
    </main>
  );
}
