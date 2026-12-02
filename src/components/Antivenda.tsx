import { quandoDizemosNao } from "../data/content";

export default function Antivenda() {
  return (
    <section className="bg-paper-dim py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
          Por que os clientes nos escolhem
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-ink">
          Abordagem consultiva, não soluções genéricas.
        </h2>
        <p className="mt-4 max-w-2xl text-ink/70">
          Nosso trabalho vai além da contratação de uma apólice. Há momentos
          em que a resposta certa não é vender uma cobertura nova.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {quandoDizemosNao.map((item) => (
            <div key={item.titulo} className="rounded-2xl bg-white p-7 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-ink/40">
                Quando a resposta é recuar
              </p>
              <h3 className="mt-3 text-lg font-bold text-ink">{item.titulo}</h3>
              <p className="mt-2 text-sm text-ink/70">{item.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
