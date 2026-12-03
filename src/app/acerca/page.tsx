import { SectionTitle } from "@/components/SectionTitle";

export const metadata = {
  title: "Acerca"
};

export default function AboutPage() {
  return (
    <main className="px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="Acerca" title="Museo del Desierto" />
        <div className="space-y-10 text-xl leading-9 text-salt/75">
          <p>
            Museo del Desierto nace como una exposición digital colectiva. Una forma de reunir las fotografías, historias y miradas de quienes recorren el norte de Chile con ATOQ.
          </p>
          <p className="font-display text-4xl leading-tight text-salt">
            Esta exposición no busca mostrar solo lugares. Busca mostrar la relación entre el paisaje y quienes se detienen a contemplarlo.
          </p>
          <p>
            El norte de Chile suele ser descrito como un territorio árido, vacío o sin interés.
            En ATOQ Expediciones no compartimos esa mirada.
          </p>
          <p>
            A través de esta exposición queremos transmitir el amor que sentimos por el desierto:
            por su inmensidad, sus formas, sus colores, su vida discreta y las experiencias que nacen
            al recorrerlo.
          </p>
          <p>
            Estas fotografías no buscan mostrar solamente lugares hermosos. Buscan compartir una
            manera de mirar.
          </p>
        </div>
      </div>
    </main>
  );
}
