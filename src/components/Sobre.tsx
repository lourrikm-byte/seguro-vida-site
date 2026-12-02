import { BRAND } from "../data/content";
import { waLink } from "../lib/whatsapp";

export default function Sobre() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
            A {BRAND}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            Uma corretora de seguros com time e telefone de verdade.
          </h2>
          <p className="mt-4 text-ink/70">
            A {BRAND} existe para mudar a relação do brasileiro com o seguro
            de vida: gente especializada atendendo caso por caso, com
            acompanhamento até o pagamento do sinistro — não só até a
            assinatura.
          </p>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-white p-8">
          <p className="text-sm font-semibold text-ink/50">Fale direto com a gente</p>
          <a
            href={waLink("Olá! Quero falar com um consultor.")}
            className="mt-4 block rounded-full bg-ink px-6 py-3.5 text-center font-semibold text-paper hover:bg-ink-light"
          >
            Falar com um consultor
          </a>
        </div>
      </div>
    </section>
  );
}
