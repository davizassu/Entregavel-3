import { Trash2, Plus, Minus, ShoppingCart, Code2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

export default function CartPanel({
  carrinho,
  valorTotal,
  totalItens,
  ultimaOperacao,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  return (
    <div
      id="painel-carrinho"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      {/* Cabeçalho do Carrinho */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Seu Carrinho</h3>
            <p className="text-xs text-slate-500">
              {totalItens === 0
                ? 'Nenhum item selecionado'
                : `${totalItens} ${totalItens === 1 ? 'item adicionado' : 'itens adicionados'}`}
            </p>
          </div>
        </div>

        {carrinho.length > 0 && (
          <button
            type="button"
            onClick={onClearCart}
            className="cursor-pointer text-xs font-semibold text-rose-600 transition hover:text-rose-700 hover:underline"
          >
            Esvaziar
          </button>
        )}
      </div>

      {/* Lista de Itens */}
      {carrinho.length === 0 ? (
        <div className="my-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
          <ShoppingCart className="mx-auto h-9 w-9 text-slate-400" />
          <p className="mt-2.5 text-sm font-semibold text-slate-700">O carrinho está vazio</p>
          <p className="mt-1 text-xs text-slate-500">
            Clique em &ldquo;Adicionar ao carrinho&rdquo; nos produtos ao lado para começar.
          </p>
        </div>
      ) : (
        <ul className="my-4 max-h-80 divide-y divide-slate-100 overflow-y-auto pr-1">
          {carrinho.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 py-3.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">{item.nome}</p>
                <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                  {formatCurrency(item.preco)} un. • Subtotal:{' '}
                  <strong className="text-slate-700">
                    {formatCurrency(item.preco * item.quantidade)}
                  </strong>
                </p>
              </div>

              {/* Controles Imutáveis de Quantidade e Remoção (filter) */}
              <div className="flex items-center gap-1.5">
                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.id, item.quantidade - 1)}
                    aria-label={`Diminuir quantidade de ${item.nome}`}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-slate-900"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-7 text-center text-xs font-bold text-slate-900 tabular-nums">
                    {item.quantidade}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.id, item.quantidade + 1)}
                    aria-label={`Aumentar quantidade de ${item.nome}`}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-slate-900"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  title="Remover item com .filter()"
                  aria-label={`Remover ${item.nome} do carrinho`}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Inspetor Didático da Última Operação Imutável */}
      <div className="rounded-xl border border-slate-200 bg-slate-900 px-3.5 py-2.5 text-xs text-slate-300">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-300">
          <Code2 className="h-3.5 w-3.5" />
          <span>Última operação imutável de estado:</span>
        </div>
        <code className="mt-1 block truncate font-mono text-[11px] text-emerald-300">
          {ultimaOperacao}
        </code>
      </div>

      {/* Resumo Financeiro em Tempo Real */}
      <div className="mt-4 rounded-2xl bg-slate-50 p-4">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span>Frete estimado</span>
          <span className="font-semibold text-emerald-700">
            {carrinho.length > 0 ? 'Grátis' : '—'}
          </span>
        </div>
        <div className="mt-2 flex items-baseline justify-between border-t border-slate-200 pt-2.5">
          <span className="text-sm font-bold text-slate-900">Valor Total</span>
          <span className="text-2xl font-extrabold text-indigo-700 tabular-nums">
            {formatCurrency(valorTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}
