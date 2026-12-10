import { Package } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductCatalog({ produtos, carrinho, onAddToCart }) {
  const obterQuantidade = (produtoId) => {
    const item = carrinho.find((i) => i.id === produtoId);
    return item ? item.quantidade : 0;
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-700 uppercase">
            <Package className="h-3.5 w-3.5" />
            Parte 2 • Catálogo &amp; Imutabilidade
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Equipamentos para Setup Dev
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Adicione produtos ao carrinho usando atualizações 100% imutáveis com spread operator (
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-xs text-slate-800">
              [...carrinho, novoItem]
            </code>
            ).
          </p>
        </div>

        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
          {produtos.length} produtos disponíveis
        </span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {produtos.map((produto) => (
          <ProductCard
            key={produto.id}
            produto={produto}
            quantidadeNoCarrinho={obterQuantidade(produto.id)}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
