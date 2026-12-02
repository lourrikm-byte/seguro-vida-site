import { waLink } from "../lib/whatsapp";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gold">
            Proteção financeira inteligente
          </p>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">
            Proteja o legado que você leva a vida inteira para construir.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-paper/80">
            Proteção patrimonial estratégica para empresários, executivos,
            profissionais e famílias que entendem que seu maior patrimônio é
            sua capacidade de gerar renda.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={waLink("Olá! Quero agendar uma reunião estratégica sobre proteção patrimonial.")}
              className="rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:bg-gold-dark"
            >
              Agende uma reunião estratégica
            </a>
            <a
              href="#simulador"
              className="rounded-full border border-paper/30 px-7 py-3.5 font-semibold text-paper transition hover:border-paper/60"
            >
              Fazer o diagnóstico
            </a>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-paper/15 pt-8 text-sm text-paper/60">
            <p>Especialista MetLife</p>
            <p>+10 anos de experiência executiva</p>
            <p>Atendimento com total confidencialidade</p>
          </div>
        </div>
        <div className="relative hidden md:block">
          <div className="absolute -inset-10 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative rounded-3xl border border-paper/10 bg-paper/5 p-8 backdrop-blur">
            <p className="text-sm font-semibold text-gold">O risco invisível</p>
            <p className="mt-3 text-paper/80">
              Empresas, investimentos e imóveis são patrimônio visível. O
              verdadeiro motor da sua riqueza costuma ser invisível: sua
              capacidade de gerar renda.
            </p>
            <div className="mt-6 space-y-3">
              {["Patrimônio visível: investimentos, imóveis, empresas", "O que fica desprotegido: sua capacidade de gerar renda"].map(
                (t) => (
                  <div key={t} className="rounded-xl bg-paper/10 px-4 py-3 text-sm text-paper/70">
                    {t}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
