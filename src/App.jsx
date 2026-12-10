import { useState } from 'react';
import { PRODUCTS } from './data/products';
import Navbar from './components/Navbar';
import InteractiveCounter from './components/InteractiveCounter';
import ProductCatalog from './components/ProductCatalog';
import CartPanel from './components/CartPanel';
import CheckoutForm from './components/CheckoutForm';

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState('todas');
  const [carrinho, setCarrinho] = useState([]);
  const [ultimaOperacao, setUltimaOperacao] = useState('const [carrinho, setCarrinho] = useState([])');
  const [pedidoConcluido, setPedidoConcluido] = useState(null);

  // Adição imutável usando spread operator [...carrinho, novoItem] ou .map()
  const handleAddToCart = (produto) => {
    if (pedidoConcluido) {
      setPedidoConcluido(null);
    }

    setCarrinho((carrinhoAtual) => {
      const jaExiste = carrinhoAtual.some((item) => item.id === produto.id);

      if (jaExiste) {
        setUltimaOperacao(
          `carrinho.map(item => item.id === ${produto.id} ? { ...item, quantidade: item.quantidade + 1 } : item)`
        );
        return carrinhoAtual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }

      const novoItem = { ...produto, quantidade: 1 };
      setUltimaOperacao(`setCarrinho([...carrinho, { id: ${produto.id}, quantidade: 1 }])`);
      return [...carrinhoAtual, novoItem];
    });
  };

  // Atualização imutável de quantidade ou remoção via filter quando chega a 0
  const handleUpdateQuantity = (produtoId, novaQuantidade) => {
    if (novaQuantidade <= 0) {
      handleRemoveItem(produtoId);
      return;
    }

    setUltimaOperacao(
      `carrinho.map(item => item.id === ${produtoId} ? { ...item, quantidade: ${novaQuantidade} } : item)`
    );
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual.map((item) =>
        item.id === produtoId ? { ...item, quantidade: novaQuantidade } : item
      )
    );
  };

  // Remoção imutável usando .filter() sem mutar o array original
  const handleRemoveItem = (produtoId) => {
    setUltimaOperacao(`setCarrinho(carrinho.filter(item => item.id !== ${produtoId}))`);
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual.filter((item) => item.id !== produtoId)
    );
  };

  // Limpeza do carrinho
  const handleClearCart = () => {
    setUltimaOperacao('setCarrinho([])');
    setCarrinho([]);
  };

  // Cálculos derivados em tempo real
  const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
  const valorTotal = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  // Conclusão do pedido: gera comprovante visual e limpa o carrinho
  const handleFinalizeOrder = ({ cliente }) => {
    const codigoAleatorio = Math.floor(100000 + Math.random() * 900000);

    setPedidoConcluido({
      codigo: codigoAleatorio,
      cliente,
      itens: [...carrinho],
      total: valorTotal,
    });

    setUltimaOperacao('setCarrinho([]) // Carrinho limpo após pedido concluído');
    setCarrinho([]);
  };

  const exibirContador = abaAtiva === 'todas' || abaAtiva === 'contador';
  const exibirLoja = abaAtiva === 'todas' || abaAtiva === 'loja';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar
        abaAtiva={abaAtiva}
        setAbaAtiva={setAbaAtiva}
        totalItens={totalItens}
        valorTotal={valorTotal}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        {/* Parte 1: Contador Interativo (useState) */}
        {exibirContador && <InteractiveCounter />}

        {/* Partes 2 e 3: Catálogo + Carrinho Imutável + Checkout com Validação */}
        {exibirLoja && (
          <section
            aria-label="Loja, Carrinho de Compras e Checkout"
            className="grid items-start gap-8 lg:grid-cols-12"
          >
            {/* Catálogo de Produtos */}
            <div className="lg:col-span-7 xl:col-span-8">
              <ProductCatalog
                produtos={PRODUCTS}
                carrinho={carrinho}
                onAddToCart={handleAddToCart}
              />
            </div>

            {/* Coluna Lateral: Carrinho + Formulário de Checkout */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
              <CartPanel
                carrinho={carrinho}
                valorTotal={valorTotal}
                totalItens={totalItens}
                ultimaOperacao={ultimaOperacao}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
              />

              <CheckoutForm
                carrinho={carrinho}
                valorTotal={valorTotal}
                pedidoConcluido={pedidoConcluido}
                onFinalizeOrder={handleFinalizeOrder}
                onNewOrder={() => setPedidoConcluido(null)}
              />
            </aside>
          </section>
        )}
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <p>
          Aplicação desenvolvida com <strong>React</strong>, <strong>Vite</strong> e{' '}
          <strong>Tailwind CSS</strong> — Práticas de Estado, Imutabilidade e Validação de Formulários.
        </p>
      </footer>
    </div>
  );
}
