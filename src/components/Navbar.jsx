import { ShoppingBag, Layers, SlidersHorizontal, Store } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

export default function Navbar({ abaAtiva, setAbaAtiva, totalItens, valorTotal }) {
  const abas = [
    { id: 'todas', label: 'Visão Completa', icone: Layers },
    { id: 'contador', label: 'Parte 1: Contador (useState)', icone: SlidersHorizontal },
    { id: 'loja', label: 'Partes 2 & 3: Loja e Checkout', icone: Store },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Marca */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              DevStore <span className="font-medium text-indigo-600">&amp; State Lab</span>
            </h1>
            <p className="text-xs text-slate-500">React • Vite • Tailwind CSS • Imutabilidade</p>
          </div>
        </div>

        {/* Navegação de Abas */}
        <nav
          aria-label="Seções da aplicação"
          className="order-3 flex w-full gap-1.5 overflow-x-auto rounded-2xl bg-slate-100 p-1 lg:order-2 lg:w-auto"
        >
          {abas.map((aba) => {
            const Icon = aba.icone;
            const ativa = abaAtiva === aba.id;
            return (
              <button
                key={aba.id}
                type="button"
                onClick={() => setAbaAtiva(aba.id)}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition lg:flex-initial ${
                  ativa
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{aba.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Resumo Rápido do Carrinho */}
        <button
          type="button"
          onClick={() => {
            if (abaAtiva === 'contador') setAbaAtiva('loja');
            const painel = document.getElementById('painel-carrinho');
            if (painel) painel.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="order-2 inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-left transition hover:border-indigo-300 hover:bg-indigo-50/50 lg:order-3"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5 text-indigo-600" />
            <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[11px] font-bold text-white">
              {totalItens}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-[11px] leading-none font-medium text-slate-500">Carrinho</p>
            <p className="mt-0.5 text-xs font-bold text-slate-900 tabular-nums">
              {formatCurrency(valorTotal)}
            </p>
          </div>
        </button>
      </div>
    </header>
  );
}
