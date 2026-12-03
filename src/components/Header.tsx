import Link from "next/link";

const nav = [
  { href: "/#exposicion", label: "Exposition" },
  { href: "/galerias", label: "Galeries" },
  { href: "/humano-en-el-desierto", label: "Humain" },
  { href: "/galerias?categoria=community", label: "Communauté" }
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-night/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-display text-xl tracking-[0.2em] text-salt">
          ATOQ
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-salt/72 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-sand">
              {item.label}
            </Link>
          ))}
        </nav>
        <nav className="fixed inset-x-0 top-16 flex gap-1 overflow-x-auto border-b border-white/10 bg-night/88 px-4 py-3 text-xs text-salt/72 backdrop-blur-xl md:hidden">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="shrink-0 rounded-full border border-white/10 px-3 py-2">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/acerca"
          className="rounded-full border border-sand/35 px-4 py-2 text-xs uppercase tracking-[0.2em] text-sand transition hover:bg-sand hover:text-night"
        >
          À propos
        </Link>
      </div>
    </header>
  );
}
