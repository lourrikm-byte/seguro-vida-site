import { useMemo, useState } from "react";
import { waLink } from "../lib/whatsapp";

function formatBRL(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

export default function Simulador() {
  const [renda, setRenda] = useState(8000);
  const [dependentes, setDependentes] = useState(2);
  const [dividas, setDividas] = useState(300000);
  const [anos, setAnos] = useState(15);

  const cobertura = useMemo(() => {
    const baseRenda = renda * 12 * anos;
    const ajusteDependentes = 1 + dependentes * 0.08;
    return Math.round(((baseRenda * ajusteDependentes) + dividas) / 10000) * 10000;
  }, [renda, dependentes, dividas, anos]);

  return (
    <section id="simulador" className="bg-ink py-24 text-paper">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-gold">
          Diagnóstico preliminar
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight">
          Qual o tamanho da proteção que a sua família precisa?
        </h2>
        <p className="mt-4 max-w-2xl text-paper/70">
          Isto não é uma cotação de preço — é uma estimativa do tamanho da
          proteção para a sua situação. O valor da cobertura e as condições
          entram na reunião estratégica, depois do diagnóstico completo.
        </p>

        <div className="mt-12 grid gap-10 rounded-3xl bg-paper/5 p-8 md:grid-cols-2 md:p-12">
          <div className="space-y-7">
            <Campo label="Renda mensal" valor={formatBRL(renda)}>
              <input
                type="range"
                min={2000}
                max={40000}
                step={500}
                value={renda}
                onChange={(e) => setRenda(Number(e.target.value))}
                className="w-full accent-gold"
              />
            </Campo>
            <Campo label="Número de dependentes" valor={String(dependentes)}>
              <input
                type="range"
                min={0}
                max={6}
                step={1}
                value={dependentes}
                onChange={(e) => setDependentes(Number(e.target.value))}
                className="w-full accent-gold"
              />
            </Campo>
            <Campo label="Dívidas em aberto (financiamento, etc.)" valor={formatBRL(dividas)}>
              <input
                type="range"
                min={0}
                max={2000000}
                step={10000}
                value={dividas}
                onChange={(e) => setDividas(Number(e.target.value))}
                className="w-full accent-gold"
              />
            </Campo>
            <Campo label="Anos de proteção desejados" valor={`${anos} anos`}>
              <input
                type="range"
                min={5}
                max={30}
                step={1}
                value={anos}
                onChange={(e) => setAnos(Number(e.target.value))}
                className="w-full accent-gold"
              />
            </Campo>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-paper/10 p-8">
            <div>
              <p className="text-sm text-paper/60">Proteção sugerida</p>
              <p className="mt-2 text-4xl font-bold text-gold">{formatBRL(cobertura)}</p>
              <p className="mt-3 text-sm text-paper/60">
                Estimativa para você se situar. O valor final da cobertura e
                do prêmio vem na proposta do seu consultor, depois da
                declaração de saúde.
              </p>
            </div>
            <a
              href={waLink(
                `Olá! Fiz um diagnóstico preliminar: renda de ${formatBRL(renda)}, ${dependentes} dependentes, ${formatBRL(dividas)} em dívidas e ${anos} anos de proteção. A proteção sugerida foi ${formatBRL(cobertura)}. Quero agendar uma reunião estratégica.`,
              )}
              className="mt-8 rounded-full bg-gold px-6 py-3.5 text-center font-semibold text-ink transition hover:bg-gold-dark"
            >
              Levar este diagnóstico para a reunião estratégica
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Campo({
  label,
  valor,
  children,
}: {
  label: string;
  valor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-paper/70">{label}</span>
        <span className="font-semibold text-paper">{valor}</span>
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}
