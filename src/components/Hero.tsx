import { waLink } from "../lib/whatsapp";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gold">
            Seguro de vida do jeito que ele sempre deveria ser
          </p>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">
            O que você constrói continua, mesmo se você não estiver lá.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-paper/80">
            Você diz quem depende de você. Um consultor dimensiona a proteção
            certa para esse momento da sua vida. Sem letra miúda, sem
            apólice genérica empurrada por banco.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={waLink("Olá! Quero entender quanto de proteção minha família precisa.")}
              className="rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:bg-gold-dark"
            >
              Falar com um consultor
            </a>
            <a
              href="#simulador"
              className="rounded-full border border-paper/30 px-7 py-3.5 font-semibold text-paper transition hover:border-paper/60"
            >
              Calcular minha proteção
            </a>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-paper/15 pt-8 text-sm">
            <div>
              <p className="text-2xl font-bold text-paper">+2.400</p>
              <p className="text-paper/60">famílias protegidas</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-paper">100%</p>
              <p className="text-paper/60">dos sinistros acompanhados até o pagamento</p>
            </div>
          </div>
        </div>
        <div className="relative hidden md:block">
          <div className="absolute -inset-10 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative rounded-3xl border border-paper/10 bg-paper/5 p-8 backdrop-blur">
            <p className="text-sm font-semibold text-gold">Exemplo de diagnóstico</p>
            <p className="mt-3 text-paper/70">Renda mensal</p>
            <p className="text-2xl font-bold">R$ 8.000</p>
            <p className="mt-4 text-paper/70">Dependentes</p>
            <p className="text-2xl font-bold">2 filhos</p>
            <div className="mt-6 rounded-2xl bg-gold/15 p-5">
              <p className="text-sm text-paper/70">Proteção sugerida</p>
              <p className="text-3xl font-bold text-gold">R$ 1,5 milhão</p>
              <p className="mt-1 text-xs text-paper/50">
                estimativa de tamanho, sem valor de prêmio — isso vem na conversa com o consultor
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
