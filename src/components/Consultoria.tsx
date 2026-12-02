const passos = [
  {
    titulo: "Conversa",
    texto: "Quem depende de você financeiramente, e por quantos anos.",
  },
  {
    titulo: "Diagnóstico",
    texto: "Renda, dívidas e o padrão de vida que a família precisa manter.",
  },
  {
    titulo: "Proposta",
    texto: "Cobertura, carência e exclusões na mesma tela — sem letra miúda.",
  },
];

export default function Consultoria() {
  return (
    <section id="como-funciona" className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
        Consultoria
      </p>
      <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-ink">
        Um consultor dimensiona a proteção com você.
      </h2>
      <p className="mt-4 max-w-2xl text-ink/70">
        A gente entende o que a sua família precisaria para manter o padrão
        de vida se a sua renda parasse. Só depois disso vem a proposta.
      </p>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {passos.map((p, i) => (
          <div key={p.titulo} className="rounded-2xl border border-ink/10 bg-white p-7">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-paper">
              {i + 1}
            </span>
            <h3 className="mt-5 text-lg font-bold text-ink">{p.titulo}</h3>
            <p className="mt-2 text-sm text-ink/70">{p.texto}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-sm font-semibold text-ink/50">
        Estratégia antes da assinatura.
      </p>
    </section>
  );
}
