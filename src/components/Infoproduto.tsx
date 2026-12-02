import { waLink } from "../lib/whatsapp";

export default function Infoproduto() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-10 rounded-3xl bg-ink p-10 text-paper md:grid-cols-2 md:p-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gold">
            Antes da reunião
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Entenda onde a proteção entra no seu planejamento — por R$ 29.
          </h2>
          <p className="mt-4 text-paper/75">
            Um guia curto de planejamento financeiro pessoal: como organizar
            o orçamento da família, onde a proteção de renda se encaixa e
            como calcular o tamanho que você precisa. Não é um panfleto de
            vendas — é o material que a gente queria que todo mundo lesse
            antes de decidir qualquer coisa.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-paper/80">
            <li>• Como dimensionar sua proteção sem depender de tabela de corretor</li>
            <li>• Onde o seguro de vida entra (e onde não entra) no seu planejamento</li>
            <li>• Um checklist para levar pronto para a conversa com o consultor</li>
          </ul>
        </div>
        <div className="flex flex-col justify-between rounded-2xl bg-paper/5 p-8">
          <div>
            <p className="text-sm text-paper/60">E-book digital</p>
            <p className="mt-1 text-4xl font-bold text-gold">R$ 29</p>
            <p className="mt-2 text-sm text-paper/60">
              pagamento único, leitura em ~25 minutos
            </p>
          </div>
          <a
            href={waLink("Olá! Quero comprar o e-book de planejamento financeiro e proteção de renda.")}
            className="mt-8 rounded-full bg-gold px-6 py-3.5 text-center font-semibold text-ink transition hover:bg-gold-dark"
          >
            Quero o e-book
          </a>
          <p className="mt-4 text-center text-xs text-paper/50">
            Termina com o convite para agendar sua conversa com um consultor.
          </p>
        </div>
      </div>
    </section>
  );
}
