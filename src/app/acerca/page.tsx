import Link from "next/link";

export const metadata = {
  title: "Acerca"
};

export default function AboutPage() {
  return (
    <main className="about-page grid min-h-[100dvh] content-center px-5 py-5 sm:px-8">
      <article className="mx-auto grid w-full max-w-3xl gap-[clamp(0.875rem,3dvh,2rem)]">
        <header>
          <p className="mb-2 text-sm uppercase tracking-[0.24em] text-sand">Acerca</p>
          <h1 className="font-display text-[clamp(2.25rem,7vw,5rem)] leading-none tracking-tight text-salt">
            Museo del Desierto
          </h1>
        </header>
        <div className="max-w-[65ch] space-y-3 text-base leading-relaxed text-salt/80 sm:text-lg">
          <p>
            Museo del Desierto reúne fotografías, historias y miradas de quienes recorren el norte de Chile con ATOQ Expediciones.
          </p>
          <p>
            Esta exposición nace del amor por la inmensidad del desierto, sus formas, sus colores y la vida discreta que lo habita.
            Cada fotografía invita a detenerse y contemplar la relación entre el paisaje y quienes lo recorren.
          </p>
        </div>
        <p className="border-l border-sand/50 pl-4 font-display text-2xl leading-tight text-salt sm:text-3xl">
          Queremos compartir una manera de mirar.
        </p>
        <nav aria-label="Museo del Desierto" className="flex flex-wrap gap-x-5 text-sm text-sand">
          <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-salt">
            Volver al inicio
          </Link>
          <a href="https://www.instagram.com/atoq_expediciones/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-salt">
            Instagram de ATOQ
          </a>
        </nav>
      </article>
    </main>
  );
}
