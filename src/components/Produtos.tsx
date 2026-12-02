import { personas } from "../data/content";
import { waLink } from "../lib/whatsapp";

export default function Produtos() {
  return (
    <section id="protecao" className="bg-paper-dim py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
          Objetivos
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-ink">
          O que você quer proteger?
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {personas.map((p) => (
            <div key={p.nome} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-ink">{p.nome}</h3>
              <p className="mt-1 text-sm font-semibold text-gold-dark">{p.protege}</p>
              <p className="mt-3 flex-1 text-sm text-ink/70">{p.pergunta}</p>
              <a
                href={waLink(`Olá! Quero proteger: ${p.protege.toLowerCase()}.`)}
                className="mt-5 text-sm font-semibold text-ink underline underline-offset-4 hover:text-gold-dark"
              >
                Falar sobre isso →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
