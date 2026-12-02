import { BRAND } from "../data/content";
import { waLink } from "../lib/whatsapp";

export default function Sobre() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
            Sobre {BRAND}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            Um consultor estratégico para decisões que exigem confiança,
            precisão e visão de longo prazo.
          </h2>
          <p className="mt-4 text-ink/70">
            {BRAND} une uma sólida experiência em gestão executiva, visão
            estratégica de negócios e especialização em planejamento de
            proteção patrimonial. Após uma trajetória de mais de 10 anos em
            posições de liderança empresarial, passou a dedicar sua atuação
            à proteção financeira de famílias, empresários e profissionais
            de alta renda.
          </p>
          <p className="mt-4 text-ink/70">
            Como especialista da MetLife, auxilia famílias e empresas a
            transformar decisões complexas em estratégias claras, seguras e
            alinhadas ao futuro.
          </p>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-white p-8">
          <p className="text-sm font-semibold text-ink/50">Fale diretamente comigo</p>
          <a
            href={waLink("Olá! Quero agendar uma reunião estratégica.")}
            className="mt-4 block rounded-full bg-ink px-6 py-3.5 text-center font-semibold text-paper hover:bg-ink-light"
          >
            Agendar minha reunião estratégica
          </a>
        </div>
      </div>
    </section>
  );
}
