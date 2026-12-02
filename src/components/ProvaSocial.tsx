import { depoimentos } from "../data/content";

export default function ProvaSocial() {
  return (
    <section id="depoimentos" className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
        Quem já recebeu
      </p>
      <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-ink">
        O que acontece quando a promessa é testada.
      </h2>
      <p className="mt-4 max-w-2xl text-ink/70">
        Antes de decidir, ouça quem já precisou. Famílias que receberam o
        valor do sinistro contam o que isso significou — com autorização de
        cada uma delas.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {depoimentos.map((d) => (
          <div key={d.nome} className="rounded-2xl border border-ink/10 bg-white p-7">
            <p className="text-xs font-bold uppercase tracking-wide text-gold-dark">
              {d.papel}
            </p>
            <p className="mt-3 text-ink/80">&ldquo;{d.texto}&rdquo;</p>
            <p className="mt-5 text-sm font-semibold text-ink">{d.nome}</p>
            <p className="text-xs text-ink/50">{d.consultor}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
