import { depoimentos } from "../data/content";

export default function ProvaSocial() {
  return (
    <section id="depoimentos" className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
        A confiança de quem escolheu proteger o que realmente importa
      </p>
      <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-ink">
        O que dizem os clientes.
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {depoimentos.map((d) => (
          <div key={d.papel} className="rounded-2xl border border-ink/10 bg-white p-7">
            <p className="text-gold-dark">★★★★★</p>
            <p className="mt-3 text-ink/80">&ldquo;{d.texto}&rdquo;</p>
            <p className="mt-5 text-xs font-bold uppercase tracking-wide text-ink/50">
              {d.papel}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
