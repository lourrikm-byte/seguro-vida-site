const pontos = [
  {
    momento: "No site",
    funcao: "Tira dúvidas gerais sobre carência, exclusões e tipos de seguro",
  },
  {
    momento: "Logo após o formulário",
    funcao: "Faz uma triagem rápida por WhatsApp antes de rotear ao consultor",
  },
  {
    momento: "Dentro do e-book",
    funcao: "Responde dúvidas sobre o conteúdo lido",
  },
  {
    momento: "Antes da reunião",
    funcao: "Prepara um briefing do seu caso para o consultor",
  },
  {
    momento: "Pós-venda",
    funcao: "Avisa quando é hora de revisar a cobertura",
  },
];

export default function ConsultivaDigital() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-gold-dark">
        Consultiva digital
      </p>
      <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-ink">
        Tire a dúvida com a IA. Decida com um consultor.
      </h2>
      <p className="mt-4 max-w-2xl text-ink/70">
        A tecnologia responde na hora o que você precisa entender. Quem
        decide a cobertura e assina a proposta com você é sempre um
        consultor humano.
      </p>
      <div className="mt-10 overflow-hidden rounded-2xl border border-ink/10">
        <table className="w-full text-left text-sm">
          <tbody>
            {pontos.map((p, i) => (
              <tr
                key={p.momento}
                className={i % 2 === 0 ? "bg-white" : "bg-paper-dim/60"}
              >
                <td className="w-56 px-6 py-4 font-semibold text-ink">
                  {p.momento}
                </td>
                <td className="px-6 py-4 text-ink/70">{p.funcao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
