# DevStore & React State Lab — Carrinho de Compras Imutável

Aplicação web interativa e responsiva construída com **React**, **Vite** e **Tailwind CSS** para demonstrar na prática os fundamentos essenciais do gerenciamento de estado moderno no React: o ciclo de re-renderização do Hook `useState`, atualizações **100% imutáveis** em estruturas de dados (arrays e objetos) e validação em tempo real de formulários estilizados com utilitários do Tailwind CSS.

---

## Funcionalidades da Aplicação

1. **Parte 1 – Contador Interativo (`useState`)**
   - Controles para **incrementar (`+1`)**, **decrementar (`-1`)** e **resetar (`0`)** o valor do contador.
   - Painel visual interativo destacando a desestruturação `[valorAtual, funcaoAtualizadora]`, o número de renderizações executadas e as 3 etapas do ciclo de atualização do React (*Trigger → Render → Commit no DOM*).

2. **Parte 2 – Mini Projeto: Catálogo & Carrinho de Compras com Imutabilidade**
   - Catálogo responsivo com **6 produtos** de tecnologia contendo categoria, título, descrição curta, ícone ilustrativo e preço formatado em Real (`R$`) via `Intl.NumberFormat('pt-BR')`.
   - Adição de novos itens ao carrinho utilizando obrigatoriamente o **spread operator** (`[...carrinho, novoItem]`) e incremento/decremento imutável de quantidades com `.map()` e `{ ...item }`.
   - Remoção de itens utilizando `.filter()` sem mutar o array original.
   - Inspetor didático exibindo em tempo real a última expressão imutável executada sobre o estado `carrinho`.
   - Cálculo dinâmico do **valor total** e da quantidade de itens com `.reduce()`.
   - **Feedback visual temporário** no botão de compra: muda para `"Adicionado ✓"` na cor verde (`bg-emerald-600`) durante **1,5 segundo** após cada clique.

3. **Parte 3 – Formulário de Checkout com Validação (Tailwind CSS)**
   - Formulário integrado ao carrinho com campos para **Nome Completo**, **E-mail** e **Endereço Completo**.
   - Validação tanto **durante a digitação (`onChange`)** quanto **no envio (`onSubmit`)**.
   - Destaque visual imediato para campos vazios ou inválidos com borda e anel vermelhos (`border-red-500 ring-red-500`) acompanhados de mensagens de erro acessíveis (`role="alert"`) em vermelho.
   - Confirmação visual de pedido concluído com resumo completo da compra e limpeza automática do carrinho (`setCarrinho([])`).

---

## Tecnologias Utilizadas

- **[React 18](https://react.dev/)** — Biblioteca para construção de interfaces declarativas baseadas em componentes e Hooks (`useState`, `useRef`, `useEffect`).
- **[Vite 6](https://vite.dev/)** — Bundler e servidor de desenvolvimento ultrarrápido com Hot Module Replacement (HMR).
- **[Tailwind CSS 4](https://tailwindcss.com/)** — Framework CSS utility-first para layout responsivo, estados de foco/validação e microinterações.
- **[Lucide React](https://lucide.dev/)** — Biblioteca de ícones vetoriais leves e consistentes.

---

## Estrutura do Projeto

```text
carrinho-react-tailwind/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/
    │   └── products.js
    ├── utils/
    │   └── formatCurrency.js
    └── components/
        ├── Navbar.jsx
        ├── InteractiveCounter.jsx
        ├── ProductCatalog.jsx
        ├── ProductCard.jsx
        ├── CartPanel.jsx
        └── CheckoutForm.jsx
```

---

## Como Instalar e Executar

### Pré-requisitos
- **Node.js** (versão 18 ou superior) e **npm** instalados.

### Passo a passo

1. Acesse a pasta raiz do projeto:
   ```bash
   cd carrinho-react-tailwind
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Abra no navegador o endereço exibido no terminal (por padrão, `http://localhost:5173`).

5. *(Opcional)* Para gerar a versão otimizada de produção:
   ```bash
   npm run build
   ```

---

## Reflexão: Imutabilidade e Spread Operator no React

> **Pergunta:** *"Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?"*

### 1. Como o React detecta mudanças de estado (`Object.is` e referências de memória)
Em JavaScript, tipos primitivos (`number`, `string`, `boolean`) são comparados por **valor**, enquanto objetos e arrays são armazenados e comparados por **referência de memória**.

Quando chamamos a função atualizadora de um `useState` (como `setCarrinho(novoValor)`), o React verifica se o estado realmente mudou comparando a referência anterior com a nova através do algoritmo `Object.is(estadoAnterior, novoEstado)`:

- **O problema da mutação direta (`carrinho.push(item)`):** O método `.push()` altera o conteúdo interno do array **no mesmo endereço de memória**. Se fizermos `carrinho.push(item)` seguido de `setCarrinho(carrinho)`, ambas as variáveis apontam exatamente para a mesma referência (`Object.is(carrinho, carrinho) === true`). Como resultado, o React entende que **não houve alteração**, ignora a re-renderização (*bailout*) e a interface na tela fica desatualizada em relação aos dados em memória.
- **Efeitos colaterais e quebra de pureza:** Mesmo quando outra atualização futura força uma renderização acidental, mutar o estado diretamente corrompe o *snapshot* da renderização anterior, quebra otimizações baseadas em comparação rasa (`React.memo`, `useMemo`, `useEffect`), gera comportamentos duplicados em `React.StrictMode` e torna o fluxo de dados imprevisível e difícil de depurar.

### 2. A importância do Spread Operator (`[...carrinho, item]`)
O **spread operator** (`...`) resolve esse problema de forma declarativa e performática:

1. **Criação de uma nova referência:** A expressão `[...carrinho, novoItem]` aloca um **novo array** em um novo endereço de memória, copiando superficialmente (*shallow copy*) todos os itens existentes de `carrinho` e adicionando `novoItem` ao final.
2. **Detecção instantânea em $O(1)$:** Ao chamar `setCarrinho([...carrinho, novoItem])`, o React compara a referência antiga com a nova (`Object.is(referenciaAntiga, referenciaNova)`), obtém `false` imediatamente — sem precisar percorrer profundamente cada propriedade de cada objeto — e agenda com segurança o ciclo de **re-renderização** e reconciliação do Virtual DOM.
3. **Preservação do histórico e previsibilidade:** O array da renderização anterior permanece intacto como uma fotografia (*snapshot*) imutável daquele instante, garantindo componentes puros. Esse mesmo princípio guia o uso de `.filter()` para remover itens (`carrinho.filter(i => i.id !== id)`) e `.map()` combinado com spread de objeto (`{ ...item, quantidade: item.quantidade + 1 }`) para atualizar itens existentes.

### Comparação Prática

```js
// ❌ ERRADO: Mutação direta (mesma referência na memória -> React NÃO re-renderiza)
const adicionarErrado = (novoItem) => {
  carrinho.push(novoItem);
  setCarrinho(carrinho); // Object.is(anterior, atual) === true -> Ignorado pelo React!
};

// ✅ CORRETO: Atualização imutável com Spread Operator (nova referência -> Re-renderização garantida)
const adicionarCorreto = (novoItem) => {
  setCarrinho((carrinhoAtual) => [...carrinhoAtual, novoItem]);
};
```
