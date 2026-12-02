import { BRAND } from "../data/content";
import { waLink } from "../lib/whatsapp";

const links = [
  { href: "#protecao", label: "O que fazemos" },
  { href: "#como-funciona", label: "Método" },
  { href: "#quem-eu-ajudo", label: "Quem eu ajudo" },
  { href: "#sobre", label: "Sobre" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-bold tracking-tight text-ink">
          {BRAND}
        </a>
        <nav className="hidden items-center gap-8 text-sm text-ink/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={waLink("Olá! Quero agendar uma reunião estratégica sobre proteção patrimonial.")}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-ink-light"
        >
          Fale conosco
        </a>
      </div>
    </header>
  );
}
