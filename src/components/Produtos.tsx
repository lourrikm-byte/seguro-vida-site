import { personas, publico } from "../data/content";
import { waLink } from "../lib/whatsapp";

export default function Produtos() {
  return (
    <section id="protecao" className="bg-paper-dim py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
          O que fazemos
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-ink">
          O seguro de vida como ferramenta estratégica de planejamento
          financeiro.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {personas.map((p) => (
            <div key={p.nome} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-ink">{p.nome}</h3>
              <p className="mt-3 flex-1 text-sm text-ink/70">{p.pergunta}</p>
              <a
                href={waLink(`Olá! Quero entender mais sobre: ${p.nome.toLowerCase()}.`)}
                className="mt-5 text-sm font-semibold text-ink underline underline-offset-4 hover:text-gold-dark"
              >
                Falar sobre isso →
              </a>
            </div>
          ))}
        </div>

        <div id="quem-eu-ajudo" className="mt-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
            Quem eu ajudo
          </p>
          <p className="mt-2 max-w-2xl text-ink/70">
            Desenvolvido para pessoas cujas decisões impactam a família, os
            negócios e o legado que deseja construir.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {publico.map((p) => (
              <span
                key={p}
                className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink/70"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
