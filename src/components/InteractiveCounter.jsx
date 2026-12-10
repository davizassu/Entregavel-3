import { useState } from 'react';
import { Plus, Minus, RotateCcw, RefreshCw, Cpu, ArrowRight, Sparkles } from 'lucide-react';

export default function InteractiveCounter() {
  // Retorno desestruturado do Hook useState: [valorAtual, funcaoAtualizadora]
  const [contador, setContador] = useState(0);
  const [renderCount, setRenderCount] = useState(1);
  const [ultimaChamada, setUltimaChamada] = useState('useState(0) — Estado inicial');
  const [animandoCiclo, setAnimandoCiclo] = useState(false);

  const dispararCicloVisual = (descricaoChamada) => {
    setUltimaChamada(descricaoChamada);
    setRenderCount((prev) => prev + 1);
    setAnimandoCiclo(true);
    setTimeout(() => setAnimandoCiclo(false), 650);
  };

  const handleIncrementar = () => {
    setContador((valorAnterior) => valorAnterior + 1);
    dispararCicloVisual('setContador(prev => prev + 1)');
  };

  const handleDecrementar = () => {
    setContador((valorAnterior) => valorAnterior - 1);
    dispararCicloVisual('setContador(prev => prev - 1)');
  };

  const handleResetar = () => {
    setContador(0);
    dispararCicloVisual('setContador(0)');
  };

  return (
    <section
      aria-labelledby="titulo-contador"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      {/* Cabeçalho da Seção */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-700 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Parte 1 • Hook useState
          </span>
          <h2 id="titulo-contador" className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Contador Interativo & Ciclo de Re-renderização
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Interaja com os controles abaixo para observar como o React gerencia o estado local e atualiza a interface.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-700">
          <RefreshCw
            className={`h-4 w-4 text-indigo-600 transition-transform duration-500 ${
              animandoCiclo ? 'rotate-180 text-emerald-600' : ''
            }`}
          />
          <span>
            Renderizações deste componente:{' '}
            <strong className="ml-1 rounded-md bg-indigo-600 px-2 py-0.5 text-white">
              #{renderCount}
            </strong>
          </span>
        </div>
      </div>

      {/* Área Principal: Painel do Contador + Anatomia do useState */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Coluna Esquerda: Contador Interativo */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-6 lg:col-span-5">
          <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Valor Atual no DOM
          </span>

          <div className="my-6 flex flex-col items-center">
            <div
              className={`flex h-28 w-36 items-center justify-center rounded-3xl border-2 text-5xl font-extrabold tabular-nums shadow-sm transition-all duration-200 ${
                animandoCiclo
                  ? 'scale-105 border-indigo-500 bg-indigo-50 text-indigo-700 ring-4 ring-indigo-500/15'
                  : contador > 0
                    ? 'border-emerald-200 bg-emerald-50/50 text-emerald-700'
                    : contador < 0
                      ? 'border-rose-200 bg-rose-50/50 text-rose-700'
                      : 'border-slate-200 bg-white text-slate-900'
              }`}
            >
              {contador}
            </div>
            <span className="mt-2.5 text-xs font-medium text-slate-500">
              {contador === 0
                ? 'Estado neutro (inicial)'
                : contador > 0
                  ? `Positivo (+${contador})`
                  : `Negativo (${contador})`}
            </span>
          </div>

          {/* Botões de Controle */}
          <div className="grid w-full grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={handleDecrementar}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 active:scale-95"
            >
              <Minus className="h-4 w-4" />
              <span>-1</span>
            </button>

            <button
              type="button"
              onClick={handleResetar}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Resetar</span>
            </button>

            <button
              type="button"
              onClick={handleIncrementar}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700 active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span>+1</span>
            </button>
          </div>
        </div>

        {/* Coluna Direita: Explicação Visual da Desestruturação [valorAtual, funcaoAtualizadora] */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-900 p-6 text-slate-100 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                <Cpu className="h-4 w-4" />
                Anatomia do Retorno do useState
              </span>
              <span className="rounded-full bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                Array de 2 posições
              </span>
            </div>

            {/* Bloco de código interativo em tempo real */}
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs sm:text-sm">
              <p className="text-slate-400">
                <span className="text-purple-400">const</span> [
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-300">
                  valorAtual
                </span>
                ,{' '}
                <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-bold text-amber-300">
                  funcaoAtualizadora
                </span>
                ] = <span className="text-sky-400">useState</span>(
                <span className="text-orange-300">0</span>);
              </p>
              <p className="mt-2 text-slate-300">
                <span className="text-slate-500">// No componente real em execução:</span>
              </p>
              <p className="mt-1">
                <span className="text-purple-400">const</span> [
                <span className="text-emerald-400">contador</span>{' '}
                <span className="text-slate-500">/* = {contador} */</span>,{' '}
                <span className="text-amber-300">setContador</span>] ={' '}
                <span className="text-sky-400">useState</span>(
                <span className="text-orange-300">0</span>);
              </p>
            </div>

            {/* Cards explicativos dos 2 elementos */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-emerald-300">
                    1. valorAtual
                  </span>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-xs font-bold text-emerald-200">
                    {contador}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  É um <strong>snapshot imutável</strong> do estado nesta renderização. Lê o dado atual para exibi-lo no JSX, nunca devendo ser reatribuído diretamente (<code>contador++</code>).
                </p>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-amber-950/30 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-amber-300">
                    2. funcaoAtualizadora
                  </span>
                  <span className="truncate rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] text-amber-200">
                    setContador
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Substitui o estado por um novo valor e <strong>agenda uma re-renderização</strong>. Último disparo:{' '}
                  <code className="rounded bg-slate-800 px-1 py-0.5 text-[11px] text-amber-200">
                    {ultimaChamada}
                  </code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Linha do Tempo Visual: Ciclo de Re-renderização */}
      <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5">
        <h3 className="text-xs font-bold tracking-wider text-indigo-900 uppercase">
          Como funciona o Ciclo de Re-renderização do React (3 Etapas)
        </h3>

        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <div
            className={`rounded-xl border bg-white p-4 transition-all duration-300 ${
              animandoCiclo ? 'border-indigo-400 shadow-sm ring-2 ring-indigo-500/20' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                1
              </span>
              <ArrowRight className="hidden h-4 w-4 text-indigo-400 md:block" />
            </div>
            <h4 className="mt-2 text-sm font-bold text-slate-900">Gatilho (Trigger)</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              O clique no botão invoca <code className="font-semibold text-indigo-700">funcaoAtualizadora(novoValor)</code>, avisando ao React que o estado mudou.
            </p>
          </div>

          <div
            className={`rounded-xl border bg-white p-4 transition-all duration-300 ${
              animandoCiclo ? 'border-indigo-400 shadow-sm ring-2 ring-indigo-500/20' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                2
              </span>
              <ArrowRight className="hidden h-4 w-4 text-indigo-400 md:block" />
            </div>
            <h4 className="mt-2 text-sm font-bold text-slate-900">Re-renderização (Render)</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              O React executa a função do componente novamente, onde <code className="font-semibold text-emerald-700">useState</code> agora retorna o novo <code className="font-semibold text-emerald-700">valorAtual</code> ({contador}).
            </p>
          </div>

          <div
            className={`rounded-xl border bg-white p-4 transition-all duration-300 ${
              animandoCiclo ? 'border-emerald-400 shadow-sm ring-2 ring-emerald-500/20' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                3
              </span>
              <span className="text-[11px] font-semibold text-emerald-700">DOM sincronizado</span>
            </div>
            <h4 className="mt-2 text-sm font-bold text-slate-900">Commit no DOM</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              O React compara o Virtual DOM anterior com o novo (reconciliação) e aplica no navegador somente a diferença mínima necessária.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
