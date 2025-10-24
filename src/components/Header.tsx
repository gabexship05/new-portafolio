import Link from "next/link";

const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-zinc-950/70 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60 border-b border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-lg">
          Gabri
        </Link>
        <nav className="flex gap-6 text-sm">
          {nav.map((i) => (
            <a
              key={i.href}
              href={i.href}
              className="text-zinc-300 hover:text-white transition-colors"
            >
              {i.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
