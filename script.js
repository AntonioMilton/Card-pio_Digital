/**
 * Cardápio Digital — JavaScript vanilla
 * Conceitos: array, objetos, arrow functions, map, filter, reduce,
 * spread, destructuring, template literals, DOM e eventos.
 */

// ---------- Dados do cardápio (array de objetos) ----------
const cardapio = [
  {
    id: 1,
    nome: "Bruschetta Italiana",
    descricao: "Pão tostado com tomate e manjericão.",
    preco: 18.9,
    categoria: "Entradas",
    imagem: "https://placehold.co/400x240/e8dcc8/5c4033?text=Bruschetta",
  },
  {
    id: 2,
    nome: "Coxinha de Frango",
    descricao: "Massa crocante recheada com frango desfiado.",
    preco: 8.5,
    categoria: "Entradas",
    imagem: "https://placehold.co/400x240/e8dcc8/5c4033?text=Coxinha",
  },
  {
    id: 3,
    nome: "Hambúrguer Artesanal",
    descricao: "Pão brioche, blend 180g, cheddar, bacon e maionese da casa.",
    preco: 35.0,
    categoria: "Pratos Principais",
    imagem: "https://placehold.co/400x240/e8dcc8/5c4033?text=Hamburguer",
  },
  {
    id: 4,
    nome: "Filé à Parmegiana",
    descricao: "Filé empanado com molho e queijo gratinado.",
    preco: 45.9,
    categoria: "Pratos Principais",
    imagem: "https://placehold.co/400x240/e8dcc8/5c4033?text=Parmegiana",
  },
  {
    id: 5,
    nome: "Macarrão ao Molho",
    descricao: "Massa com molho vermelho caseiro e queijo ralado.",
    preco: 28.0,
    categoria: "Pratos Principais",
    imagem: "https://placehold.co/400x240/e8dcc8/5c4033?text=Macarrao",
  },
  {
    id: 6,
    nome: "Refrigerante Lata",
    descricao: "Coca-Cola, Guaraná ou Sprite (350 ml).",
    preco: 6.0,
    categoria: "Bebidas",
    imagem: "https://placehold.co/400x240/d4e8f5/333?text=Refrigerante",
  },
  {
    id: 7,
    nome: "Suco Natural",
    descricao: "Laranja, limão ou maracujá (300 ml).",
    preco: 10.0,
    categoria: "Bebidas",
    imagem: "https://placehold.co/400x240/d4f5d4/333?text=Suco",
  },
  {
    id: 8,
    nome: "Brownie com Sorvete",
    descricao: "Brownie de chocolate com bola de sorvete de creme.",
    preco: 18.0,
    categoria: "Sobremesas",
    imagem: "https://placehold.co/400x240/f5e6d3/5c4033?text=Brownie",
  },
  {
    id: 9,
    nome: "Pudim de Leite",
    descricao: "Pudim tradicional com calda de caramelo.",
    preco: 12.0,
    categoria: "Sobremesas",
    imagem: "https://placehold.co/400x240/f5e6d3/5c4033?text=Pudim",
  },
];

// Pedido começa vazio; vamos acrescentar itens com spread [...]
let pedido = [];

// Categoria selecionada no filtro ("Todas" mostra tudo)
let categoriaAtiva = "Todas";

// ---------- Referências ao HTML (DOM) ----------
const gridItens = document.getElementById("gridItens");
const botoesCategoria = document.getElementById("botoesCategoria");
const listaPedido = document.getElementById("listaPedido");
const qtdItens = document.getElementById("qtdItens");
const valorTotal = document.getElementById("valorTotal");
const btnFinalizar = document.getElementById("btnFinalizar");

// Formata número como moeda brasileira (ex.: 25 -> "R$ 25,00")
const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Lista única de categorias a partir do cardápio (para os botões)
const pegarCategorias = () => {
  const nomes = cardapio.map((item) => item.categoria);
  return ["Todas", ...new Set(nomes)];
};

// filter(): deixa só os itens da categoria escolhida (ou todos)
const filtrarPorCategoria = (itens, categoria) => {
  if (categoria === "Todas") return itens;
  return itens.filter((item) => item.categoria === categoria);
};

// map(): monta o HTML de cada card e junta tudo em uma string
const montarCardsHTML = (itens) => {
  return itens
    .map((item) => {
      // destructuring: puxa propriedades do objeto em variáveis separadas
      const { id, nome, descricao, preco, imagem } = item;
      const precoTexto = formatarPreco(preco);
      // template literal: string com variáveis dentro de `...`
      return `
        <article class="card-item" data-id="${id}">
          <img src="${imagem}" alt="${nome}">
          <h3>${nome}</h3>
          <p class="descricao">${descricao}</p>
          <p class="preco">${precoTexto}</p>
          <button type="button" class="btn-adicionar" data-id="${id}">
            Adicionar
          </button>
        </article>
      `;
    })
    .join("");
};

// Desenha os cards na tela e liga o clique em "Adicionar"
const renderizarCardapio = () => {
  const filtrados = filtrarPorCategoria(cardapio, categoriaAtiva);
  gridItens.innerHTML = montarCardsHTML(filtrados);

  document.querySelectorAll(".btn-adicionar").forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = Number(botao.dataset.id);
      adicionarAoPedido(id);
    });
  });
};

// Botões de filtro (Todas, Entradas, Bebidas...)
const renderizarBotoesCategoria = () => {
  const categorias = pegarCategorias();
  botoesCategoria.innerHTML = categorias
    .map(
      (cat) =>
        `<button type="button" class="btn-categoria${
          cat === categoriaAtiva ? " ativo" : ""
        }" data-categoria="${cat}">${cat}</button>`
    )
    .join("");

  botoesCategoria.querySelectorAll(".btn-categoria").forEach((btn) => {
    btn.addEventListener("click", () => {
      categoriaAtiva = btn.dataset.categoria;
      renderizarBotoesCategoria();
      renderizarCardapio();
    });
  });
};

// Busca o item no cardápio pelo id
const buscarItemPorId = (id) => cardapio.find((item) => item.id === id);

// spread: copia o pedido antigo e coloca o novo item no final
const adicionarAoPedido = (id) => {
  const item = buscarItemPorId(id);
  if (!item) return;
  pedido = [...pedido, item];
  atualizarResumoPedido();
};

// filter: tira só a linha do índice clicado (o resto do pedido continua)
const removerDoPedido = (indice) => {
  pedido = pedido.filter((_, i) => i !== indice);
  atualizarResumoPedido();
};

// reduce: soma os preços de todos os itens do pedido
const calcularTotal = (itens) =>
  itens.reduce((soma, item) => soma + item.preco, 0);

// Atualiza lista, quantidade e total na tela
const atualizarResumoPedido = () => {
  qtdItens.textContent = pedido.length;

  listaPedido.innerHTML = pedido
    .map(
      (item, indice) => `
        <li class="linha-pedido">
          <span>${item.nome} — ${formatarPreco(item.preco)}</span>
          <button type="button" class="btn-remover" data-indice="${indice}">
            Remover
          </button>
        </li>
      `
    )
    .join("");

  listaPedido.querySelectorAll(".btn-remover").forEach((botao) => {
    botao.addEventListener("click", () => {
      const indice = Number(botao.dataset.indice);
      removerDoPedido(indice);
    });
  });

  const total = calcularTotal(pedido);
  valorTotal.textContent = formatarPreco(total);
};

// Volta tudo como no início da página (pedido vazio, categoria "Todas")
const reiniciarTudo = () => {
  pedido = [];
  categoriaAtiva = "Todas";
  renderizarBotoesCategoria();
  renderizarCardapio();
  atualizarResumoPedido();
};

// Botão finalizar: mostra mensagem, zera o pedido e recarrega a tela inicial
const finalizarPedido = () => {
  if (pedido.length === 0) {
    alert("Adicione pelo menos um item ao pedido.");
    return;
  }
  const total = formatarPreco(calcularTotal(pedido));
  alert(`Pedido registrado! Total: ${total}\n(Obrigado pela preferência.)`);
  reiniciarTudo();
};

btnFinalizar.addEventListener("click", finalizarPedido);

// Primeira carga da página
renderizarBotoesCategoria();
renderizarCardapio();
