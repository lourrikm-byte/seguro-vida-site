import { useState } from "react";
import { waLink } from "../lib/whatsapp";
import { BRAND } from "../data/content";

const objetivos = [
  "Proteção da renda",
  "Continuidade do negócio",
  "Planejamento sucessório",
  "Segurança financeira da família",
  "Outro",
];

const horarios = ["Manhã", "Tarde", "Noite", "Tanto faz"];

export default function CtaFinal() {
  const [nome, setNome] = useState("");
  const [objetivo, setObjetivo] = useState(objetivos[0]);
  const [horario, setHorario] = useState(horarios[0]);

  const mensagem = `Olá! Meu nome é ${nome || "___"}. Quero proteger: ${objetivo}. Melhor horário para falar: ${horario}.`;

  return (
    <section className="bg-ink py-24 text-paper">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          O maior patrimônio da sua família é a sua capacidade de gerar
          renda.
        </h2>
        <p className="mt-4 text-paper/70">
          Vamos desenvolver uma estratégia de proteção que preserve tudo o
          que você construiu. Fale com {" "}
          <span className="font-semibold text-gold">{BRAND}</span>, sem
          custo e sem compromisso.
        </p>

        <form
          className="mt-10 space-y-4 rounded-3xl bg-paper/5 p-8 text-left"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="text-sm text-paper/60">Seu nome</label>
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="mt-1 w-full rounded-xl border border-paper/20 bg-transparent px-4 py-3 text-paper placeholder:text-paper/40 focus:border-gold focus:outline-none"
              placeholder="Como podemos te chamar?"
            />
          </div>
          <div>
            <label className="text-sm text-paper/60">O que você quer proteger</label>
            <select
              value={objetivo}
              onChange={(e) => setObjetivo(e.target.value)}
              className="mt-1 w-full rounded-xl border border-paper/20 bg-ink px-4 py-3 text-paper focus:border-gold focus:outline-none"
            >
              {objetivos.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-paper/60">Melhor horário para falar</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {horarios.map((h) => (
                <button
                  type="button"
                  key={h}
                  onClick={() => setHorario(h)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    horario === h
                      ? "bg-gold text-ink"
                      : "bg-paper/10 text-paper/70 hover:bg-paper/20"
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>

          <a
            href={waLink(mensagem)}
            className="mt-2 block rounded-full bg-gold px-6 py-3.5 text-center font-semibold text-ink transition hover:bg-gold-dark"
          >
            Agendar minha reunião estratégica
          </a>
          <p className="text-center text-xs text-paper/40">
            Ao enviar, seu WhatsApp abre com a mensagem pronta. Sem custo e
            sem compromisso; seus dados ficam só com a gente.
          </p>
        </form>
      </div>
    </section>
  );
}
