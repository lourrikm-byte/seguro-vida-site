import { metodo } from "../data/content";

export default function Consultoria() {
  return (
    <section id="como-funciona" className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
        O método
      </p>
      <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-ink">
        Uma estratégia de proteção, não uma apólice avulsa.
      </h2>
      <p className="mt-4 max-w-2xl text-ink/70">
        A proteção estratégica transforma o risco invisível — sua capacidade
        de gerar renda — em um planejamento financeiro sólido.
      </p>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {metodo.map((p, i) => (
          <div key={p.titulo} className="rounded-2xl border border-ink/10 bg-white p-7">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-paper">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 text-lg font-bold text-ink">{p.titulo}</h3>
            <p className="mt-2 text-sm text-ink/70">{p.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
