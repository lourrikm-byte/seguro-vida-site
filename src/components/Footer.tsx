import { BRAND } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper py-10 text-sm text-ink/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 text-center">
        <p>
          {BRAND} Seguros — corretora de seguros autorizada. Sujeito a análise
          de perfil e declaração de saúde.
        </p>
        <p>@zeloseguros · placeholder — ajuste com os dados reais da corretora</p>
      </div>
    </footer>
  );
}
