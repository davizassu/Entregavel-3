import { useState } from 'react';
import {
  CreditCard,
  AlertCircle,
  CheckCircle2,
  User,
  Mail,
  MapPin,
  ShoppingBag,
} from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const ESTADO_INICIAL_FORM = {
  nome: '',
  email: '',
  endereco: '',
};

function validarCampo(campo, valor) {
  const texto = valor.trim();

  if (campo === 'nome') {
    if (!texto) {
      return 'O campo Nome Completo é obrigatório.';
    }
    if (texto.length < 3) {
      return 'Informe um nome válido com pelo menos 3 caracteres.';
    }
    return '';
  }

  if (campo === 'email') {
    if (!texto) {
      return 'O campo E-mail é obrigatório.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(texto)) {
      return 'Digite um e-mail válido (exemplo: cliente@dominio.com).';
    }
    return '';
  }

  if (campo === 'endereco') {
    if (!texto) {
      return 'O campo Endereço de entrega é obrigatório.';
    }
    if (texto.length < 8) {
      return 'Informe o endereço completo (rua, número e bairro).';
    }
    return '';
  }

  return '';
}

export default function CheckoutForm({
  carrinho,
  valorTotal,
  pedidoConcluido,
  onFinalizeOrder,
  onNewOrder,
}) {
  const [form, setForm] = useState(ESTADO_INICIAL_FORM);
  const [erros, setErros] = useState({});
  const [tocados, setTocados] = useState({});
  const [erroCarrinhoVazio, setErroCarrinhoVazio] = useState('');

  // Validação em tempo real durante a digitação (onChange)
  const handleChange = (evento) => {
    const { name, value } = evento.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    setTocados((prev) => ({ ...prev, [name]: true }));
    setErros((prev) => ({
      ...prev,
      [name]: validarCampo(name, value),
    }));

    if (erroCarrinhoVazio && carrinho.length > 0) {
      setErroCarrinhoVazio('');
    }
  };

  const handleBlur = (evento) => {
    const { name, value } = evento.target;
    setTocados((prev) => ({ ...prev, [name]: true }));
    setErros((prev) => ({
      ...prev,
      [name]: validarCampo(name, value),
    }));
  };

  // Validação completa no envio do formulário (onSubmit)
  const handleSubmit = (evento) => {
    evento.preventDefault();

    const novosErros = {
      nome: validarCampo('nome', form.nome),
      email: validarCampo('email', form.email),
      endereco: validarCampo('endereco', form.endereco),
    };

    setTocados({
      nome: true,
      email: true,
      endereco: true,
    });
    setErros(novosErros);

    const formularioInvalido = Object.values(novosErros).some((mensagem) => mensagem !== '');

    if (carrinho.length === 0) {
      setErroCarrinhoVazio(
        'Adicione pelo menos 1 produto ao carrinho antes de finalizar o pedido.'
      );
      return;
    }

    setErroCarrinhoVazio('');

    if (formularioInvalido) {
      return;
    }

    onFinalizeOrder({
      cliente: {
        nome: form.nome.trim(),
        email: form.email.trim(),
        endereco: form.endereco.trim(),
      },
    });

    setForm(ESTADO_INICIAL_FORM);
    setErros({});
    setTocados({});
  };

  // Confirmação visual quando o pedido foi concluído com sucesso
  if (pedidoConcluido) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-xs">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 uppercase">
              Pedido #{pedidoConcluido.codigo}
            </span>
            <h3 className="mt-1 text-lg font-extrabold text-emerald-950">
              Pedido concluído com sucesso!
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800">
              Obrigado, <strong>{pedidoConcluido.cliente.nome}</strong>! Enviamos os detalhes para{' '}
              <strong>{pedidoConcluido.cliente.email}</strong> e o carrinho foi limpo.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-emerald-200/80 bg-white p-4 text-xs text-slate-700">
          <p className="font-semibold text-slate-900">Resumo da entrega:</p>
          <p className="mt-0.5 text-slate-600">{pedidoConcluido.cliente.endereco}</p>

          <ul className="mt-3 divide-y divide-slate-100 border-t border-slate-100 pt-2">
            {pedidoConcluido.itens.map((item) => (
              <li key={item.id} className="flex justify-between py-1.5">
                <span>
                  {item.quantidade}x {item.nome}
                </span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(item.preco * item.quantidade)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-2.5 text-sm font-bold text-slate-900">
            <span>Total pago</span>
            <span className="text-emerald-700 tabular-nums">
              {formatCurrency(pedidoConcluido.total)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onNewOrder}
          className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Iniciar Nova Compra</span>
        </button>
      </div>
    );
  }

  const nomeComErro = Boolean(tocados.nome && erros.nome);
  const emailComErro = Boolean(tocados.email && erros.email);
  const enderecoComErro = Boolean(tocados.endereco && erros.endereco);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="border-b border-slate-100 pb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-800 uppercase">
          <CreditCard className="h-3.5 w-3.5" />
          Parte 3 • Checkout Validado
        </span>
        <h3 className="mt-2 text-lg font-bold text-slate-900">Finalizar Compra</h3>
        <p className="mt-0.5 text-xs text-slate-500">
          Preencha seus dados de entrega. Os campos são validados ao digitar e ao enviar.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        {/* Campo Nome Completo */}
        <div>
          <label
            htmlFor="checkout-nome"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
          >
            <User className="h-3.5 w-3.5 text-slate-400" />
            <span>
              Nome Completo <span className="text-red-500">*</span>
            </span>
          </label>
          <input
            id="checkout-nome"
            name="nome"
            type="text"
            value={form.nome}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Ex: Ana Carolina Silva"
            aria-invalid={nomeComErro}
            aria-describedby={nomeComErro ? 'erro-nome' : undefined}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 transition outline-none placeholder:text-slate-400 ${
              nomeComErro
                ? 'border-red-500 bg-red-50/40 ring-1 ring-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500'
                : 'border-slate-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25'
            }`}
          />
          {nomeComErro && (
            <p
              id="erro-nome"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-red-500" />
              <span>{erros.nome}</span>
            </p>
          )}
        </div>

        {/* Campo E-mail */}
        <div>
          <label
            htmlFor="checkout-email"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
          >
            <Mail className="h-3.5 w-3.5 text-slate-400" />
            <span>
              E-mail <span className="text-red-500">*</span>
            </span>
          </label>
          <input
            id="checkout-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Ex: ana.silva@email.com"
            aria-invalid={emailComErro}
            aria-describedby={emailComErro ? 'erro-email' : undefined}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 transition outline-none placeholder:text-slate-400 ${
              emailComErro
                ? 'border-red-500 bg-red-50/40 ring-1 ring-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500'
                : 'border-slate-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25'
            }`}
          />
          {emailComErro && (
            <p
              id="erro-email"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-red-500" />
              <span>{erros.email}</span>
            </p>
          )}
        </div>

        {/* Campo Endereço */}
        <div>
          <label
            htmlFor="checkout-endereco"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
          >
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            <span>
              Endereço Completo <span className="text-red-500">*</span>
            </span>
          </label>
          <textarea
            id="checkout-endereco"
            name="endereco"
            rows={2}
            value={form.endereco}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Ex: Av. Paulista, 1500, Apto 42 - Bela Vista, São Paulo/SP"
            aria-invalid={enderecoComErro}
            aria-describedby={enderecoComErro ? 'erro-endereco' : undefined}
            className={`w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 transition outline-none placeholder:text-slate-400 ${
              enderecoComErro
                ? 'border-red-500 bg-red-50/40 ring-1 ring-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500'
                : 'border-slate-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25'
            }`}
          />
          {enderecoComErro && (
            <p
              id="erro-endereco"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-red-500" />
              <span>{erros.endereco}</span>
            </p>
          )}
        </div>

        {/* Alerta caso tente finalizar com carrinho vazio */}
        {(erroCarrinhoVazio && carrinho.length === 0) && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
            <span>{erroCarrinhoVazio}</span>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-600 active:scale-[0.99]"
        >
          <CreditCard className="h-4 w-4" />
          <span>
            Confirmar Pedido{' '}
            {carrinho.length > 0 ? `(${formatCurrency(valorTotal)})` : ''}
          </span>
        </button>
      </form>
    </div>
  );
}
