import { useState, useRef, useEffect } from 'react';
import {
  Keyboard,
  Mouse,
  Headphones,
  Monitor,
  Cable,
  Camera,
  ShoppingCart,
  Check,
} from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const ICON_MAP = {
  keyboard: Keyboard,
  mouse: Mouse,
  headphones: Headphones,
  monitor: Monitor,
  cable: Cable,
  camera: Camera,
};

export default function ProductCard({ produto, quantidadeNoCarrinho, onAddToCart }) {
  const [adicionadoRecentemente, setAdicionadoRecentemente] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAdicionar = () => {
    onAddToCart(produto);
    setAdicionadoRecentemente(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setAdicionadoRecentemente(false);
    }, 1500);
  };

  const IconComponent = ICON_MAP[produto.icone] || ShoppingCart;

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
      <div>
        {/* Topo Visual / Ilustração com Ícone */}
        <div
          className={`relative flex h-36 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${produto.corGradiente} p-4 text-white`}
        >
          <span className="absolute top-3 left-3 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-xs">
            {produto.destaque}
          </span>

          {quantidadeNoCarrinho > 0 && (
            <span className="absolute top-3 right-3 rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs">
              {quantidadeNoCarrinho}x no carrinho
            </span>
          )}

          <IconComponent className="h-14 w-14 drop-shadow-sm transition-transform duration-300 group-hover:scale-110" />
        </div>

        {/* Informações do Produto */}
        <div className="mt-4">
          <span className="text-[11px] font-semibold tracking-wider text-indigo-600 uppercase">
            {produto.categoria}
          </span>
          <h3 className="mt-1 text-base font-bold text-slate-900">{produto.nome}</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{produto.descricao}</p>
        </div>
      </div>

      {/* Preço e Botão com Feedback Visual de 1.5s */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="flex items-baseline justify-between">
          <span className="text-xs text-slate-500">Preço à vista</span>
          <span className="text-lg font-extrabold text-slate-900 tabular-nums">
            {formatCurrency(produto.preco)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdicionar}
          className={`mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-xs transition-all duration-200 active:scale-[0.98] ${
            adicionadoRecentemente
              ? 'bg-emerald-600 text-white ring-4 ring-emerald-500/25 hover:bg-emerald-700'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {adicionadoRecentemente ? (
            <>
              <Check className="h-4 w-4 stroke-[2.5]" />
              <span>Adicionado ✓</span>
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" />
              <span>Adicionar ao carrinho</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
