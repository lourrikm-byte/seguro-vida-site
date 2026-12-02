import { useState } from "react";
import { faq } from "../data/content";

const tabs = [
  { key: "geral", label: "Geral" },
  { key: "tipos", label: "Tipos de seguro" },
  { key: "sinistro", label: "Sinistro" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function Faq() {
  const [tab, setTab] = useState<TabKey>("geral");
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-24">
      <p className="text-center text-sm font-semibold uppercase tracking-wide text-gold-dark">
        FAQ
      </p>
      <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-ink">
        Nós temos as respostas.
      </h2>

      <div className="mt-10 flex justify-center gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => {
              setTab(t.key);
              setOpen(0);
            }}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              tab === t.key
                ? "bg-ink text-paper"
                : "bg-paper-dim text-ink/60 hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-3">
        {faq[tab].map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="rounded-2xl border border-ink/10 bg-white">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-ink"
              >
                {item.q}
                <span className="ml-4 text-xl text-ink/40">{isOpen ? "×" : "+"}</span>
              </button>
              {isOpen && (
                <p className="px-6 pb-5 text-sm text-ink/70">{item.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
