import Link from "next/link";
import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night px-4 py-10 text-salt/65 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl text-salt">Museo del Desierto</p>
          <p className="mt-2 max-w-xl text-sm">
            Una exposición digital colectiva de ATOQ sobre paisaje, memoria y aventura.
          </p>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <Link href="/acerca" className="hover:text-sand">
            Acerca
          </Link>
          <a
            href="https://www.instagram.com/atoq_expediciones/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-sand"
          >
            <Instagram size={18} />
            @atoq_expediciones
          </a>
        </div>
      </div>
    </footer>
  );
}
