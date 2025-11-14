import { buscarProdutos } from "./api.js";
import {
  adicionarAoCarrinho,
  buscarContagemItensCarrinho,
  buscarItensCarrinho,
  removerDoCarrinho,
  removerProdutoInteiro,
  limparCarrinho,
} from "./carrinho.js";

const root = document.getElementById("root");

let produtos = [];

function renderizarCabecalho() {
  const contagemItens = buscarContagemItensCarrinho();
  return `
   <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div class="container-fluid">
        <a class="navbar-brand d-flex align-items-center" href="#" style=" width: 1009px; height: 60px;">
          <img src="static/img/1600w-xRNFUHSf4S4.PNG" alt="Logo Cafeteria" class="logo-img" width="15%">
          
        </a>
        <a class="nav-link text-black" href="#carrinho">
          <i class="bi bi-cart-fill"></i> Carrinho
          <span class="badge bg-danger">${contagemItens}</span>
        </a>
      </div>
    </nav>
  `;
}

function criarCardProduto(produto) {
  const card = document.createElement("div");
  card.className = "col-lg-3 col-md-4 col-sm-6 mb-4";
  card.innerHTML = `
    <div class="card h-100">
      <img src="${produto.imagem}" class="card-img-top" alt="${produto.titulo}">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${produto.titulo}</h5>
        <p class="card-text">${produto.descricao}</p>
        <p class="card-text"><strong>Ingredientes:</strong> ${produto.ingredientes.join(
          ", "
        )}</p>
        <h6 class="card-subtitle mb-2 text-muted">Preço: R$${produto.preco.toFixed(
          2
        )}</h6>
        <button class="btn btn-primary mt-auto">
          <i class="bi bi-cart-plus"></i> Adicionar ao Carrinho
        </button>
      </div>
    </div>
  `;
  card.querySelector("button").addEventListener("click", () => {
    adicionarAoCarrinho(produto);
    controladorpag();
  });
  return card;
}

async function renderizarPaginaInicial(produtos) {
  root.innerHTML = `
    ${renderizarCabecalho()}
    <main class="container mt-4">
    <div id="menu-bebidas" class="section__header-stack">
      <h1 class="section__title heading h3">Nossos Cafés</h1>
      </div>
      <div id="lista-produtos" class="row"></div>
    </main>
    
  `;
  const listaProdutos = document.getElementById("lista-produtos");
  if (produtos.length === 0) {
    listaProdutos.innerHTML = `<p class="text-center">Nenhum produto encontrado. O servidor da API está rodando?</p>`;
    return;
  }
  produtos.forEach((produto) => {
    listaProdutos.appendChild(criarCardProduto(produto));
  });
}

function renderizarPaginaCarrinho() {
  const itensCarrinho = buscarItensCarrinho();
  const total = itensCarrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  if (itensCarrinho.length === 0) {
    root.innerHTML = `
      <main class="container mt-4">
        <div class="cart-wrapper">
          <div class="cart-wrapper__inner">
            <div class="cart-wrapper__inner-inner">
              <div class="container container--flush">
                
                <div class="cart-layout">
                
                  <div class="cart-layout__main">
                    <div class="card">
                      <div class="card__section">
                        <h2 class="text-center">Seu carrinho está vazio</h2>
                        <p class="text-center">Continue comprando para adicionar itens.</p>
                      </div>
                    </div>
                  </div>
                  
                  <div class="cart-layout__sidebar">
                    <div class="cart-recap">
                      <div class="cart-recap__scroller">
                        <a class="metade" href="#">
                          <span class="page__button-action button botaocontinuar" style="line-height: 50px;">
                            CONTINUAR COMPRANDO
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                  
                </div> </div>
            </div>
          </div>
        </div>
      </main>
    `;

    document.querySelector(".botaocontinuar").addEventListener("click", (e) => {
      e.preventDefault();
      window.location.hash = "#";
    });
    return;
  }

  const itensHTML = itensCarrinho
    .map((item) => {
      const subtotal = item.preco * item.quantidade;
      return `
      <tr class="line-item line-item--stack" data-id="${item.id}">
        <td class="line-item__product-info">
          <div class="line-item__product-info-wrapper">
            <div class="line-item__image-wrapper">
              <div class="aspect-ratio" style="padding-bottom: 100.0%">
                <img src="${item.imagem}" alt="${item.titulo}">
              </div>
            </div>
            <div class="line-item__meta">
              <a href="#" class="line-item__title link text--strong">${
                item.titulo
              }</a>
              <div class="line-item__price-list">
                <span class="line-item__price">R$ ${item.preco.toFixed(
                  2
                )}</span>
              </div>
              
              <div class="line-item__quantity hidden-tablet-and-up">
                <div class="quantity-selector">
                  <button type="button" class="quantity-selector__button diminuir-qtd" aria-label="Diminuir quantidade em 1">
                    <svg class="icon icon--minus" viewBox="0 0 10 2" role="presentation"><path d="M10 0v2H0V0z" fill="currentColor"></path></svg>
                  </button>
                  <input aria-label="Quantidade" class="quantity-selector__value" value="${
                    item.quantidade
                  }" size="2" readonly>
                  <button type="button" class="quantity-selector__button aumentar-qtd" aria-label="Aumentar quantidade em 1">
                    <svg class="icon icon--plus" viewBox="0 0 10 10" role="presentation"><path d="M6 4h4v2H6v4H4V6H0V4h4V0h2v4z" fill="currentColor" fill-rule="evenodd"></path></svg>
                  </button>
                </div>
                <a href="#" class="line-item__quantity-remove link remover-item">Remover</a>
              </div>
            </div>
          </div>
        </td>
        
        <td class="line-item__quantity table__cell--center hidden-phone">
          <div class="quantity-selector">
            <button type="button" class="quantity-selector__button diminuir-qtd" aria-label="Diminuir quantidade em 1">
              <svg class="icon icon--minus" viewBox="0 0 10 2" role="presentation"><path d="M10 0v2H0V0z" fill="currentColor"></path></svg>
            </button>
            <input aria-label="Quantidade" class="quantity-selector__value" value="${
              item.quantidade
            }" size="2" readonly>
            <button type="button" class="quantity-selector__button aumentar-qtd" aria-label="Aumentar quantidade em 1">
              <svg class="icon icon--plus" viewBox="0 0 10 10" role="presentation"><path d="M6 4h4v2H6v4H4V6H0V4h4V0h2v4z" fill="currentColor" fill-rule="evenodd"></path></svg>
            </button>
          </div>
          <a href="#" class="line-item__quantity-remove link remover-item">Remover</a>
        </td>
        
        <td class="line-item__line-price table__cell--right hidden-phone">
          <span>R$ ${subtotal.toFixed(2)}</span>
        </td>
      </tr>
    `;
    })
    .join("");

  root.innerHTML = `
    <main class="container mt-4">
      <div class="cart-wrapper">
        <div class="cart-wrapper__inner">
          <div class="cart-wrapper__inner-inner">
            <div class="container container--flush">
            
              <div class="cart-layout">
              
                <div class="cart-layout__main">
                  <div class="card">
                    <div class="table-wrapper">
                      <table class="line-item-table table table--loose">
                        <thead class="hidden-phone">
                          <tr>
                            <th>Produto</th>
                            <th class="table__cell--center">Quantidade</th>
                            <th class="table__cell--right">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${itensHTML}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                
                <div class="cart-layout__sidebar">
                  <div class="cart-recap">
                    <div class="cart-recap__scroller">
                      <div class="card">
                        <div class="card__section">
                          <div class="cart-recap__price-line text--pull">
                            <span class="cart-recap__price-line-label">Total</span>
                            <span class="cart-recap__price-line-price">R$ ${total.toFixed(
                              2
                            )}</span>
                          </div>
                          
                          <form method="post" action="/cart" class="ymp-CrtpageMainFrm">
                            <button type="button" class="cart-recap__checkout button button--primary button--full button--large">FINALIZAR COMPRA</button>
                            <a class="metade" href="#">
                              <span class="page__button-action button botaocontinuar" style="line-height: 50px;">CONTINUAR COMPRANDO</span>
                            </a>
                          </form>
                        </div>
                      </div>
                      
                      </div>
                  </div>
                </div>
                
              </div> </div>
          </div>
        </div>
      </div>
    </main>
  `;

  document.querySelectorAll(".diminuir-qtd").forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const itemId = e.target.closest("tr").dataset.id;
      const item = itensCarrinho.find((item) => item.id == itemId);
      removerDoCarrinho(item.id);
      controladorpag();
    });
  });

  document.querySelectorAll(".aumentar-qtd").forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const itemId = e.target.closest("tr").dataset.id;
      const item = itensCarrinho.find((item) => item.id == itemId);
      adicionarAoCarrinho(item);
      controladorpag();
    });
  });

  document.querySelectorAll(".remover-item").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const itemId = e.target.closest("tr").dataset.id;
      const item = itensCarrinho.find((item) => item.id == itemId);
      removerProdutoInteiro(item.id);
      controladorpag();
    });
  });

  document.querySelector(".botaocontinuar").addEventListener("click", (e) => {
    e.preventDefault();
    window.location.hash = "#";
  });

  document
    .querySelector(".cart-recap__checkout")
    .addEventListener("click", (e) => {
      e.preventDefault();
      window.location.hash = "#finalizar";
    });
}

function renderizarPaginaFinalizar() {
  const itensCarrinho = buscarItensCarrinho();
  const total = itensCarrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  root.innerHTML = `
    ${renderizarCabecalho()}
    <main class="container mt-4">
      <h1 class="mb-4">Finalizar Compra</h1>
      <div class="row">
        <div class="col-md-7">
          <h4>Informações de Entrega</h4>
          <form id="form-finalizar">
            <div class="mb-3">
              <label for="endereco" class="form-label">Endereço de Entrega</label>
              <input type="text" class="form-control" id="endereco" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Método de Pagamento</label>
              <select class="form-select" id="pagamento" required>
                <option value="">Selecione um método...</option>
                <option value="cartao-credito">Cartão de Crédito</option>
                <option value="boleto">Boleto</option>
                <option value="pix">PIX</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">Finalizar</button>
          </form>
        </div>
        <div class="col-md-5">
          <h4>Resumo do Pedido</h4>
          <ul class="list-group mb-3">
            ${itensCarrinho
              .map(
                (item) => `
              <li class="list-group-item d-flex justify-content-between">
                <div>
                  <h6 class="my-0">${item.titulo}</h6>
                  <small class="text-muted">Quantidade: ${
                    item.quantidade
                  }</small>
                </div>
                <span class="text-muted">R$${(
                  item.preco * item.quantidade
                ).toFixed(2)}</span>
              </li>
            `
              )
              .join("")}
            <li class="list-group-item d-flex justify-content-between">
              <span>Total (BRL)</span>
              <strong>R$${total.toFixed(2)}</strong>
            </li>
          </ul>
        </div>
      </div>
    </main>
  `;

  document
    .getElementById("form-finalizar")
    .addEventListener("submit", (evento) => {
      evento.preventDefault();
      const endereco = document.getElementById("endereco").value;
      const pagamento = document.getElementById("pagamento").value;
      if (endereco.trim() === "" || pagamento === "") {
        alert("Por favor, preencha todos os campos.");
        return;
      }

      alert("Compra confirmada! Obrigado pelo seu pedido.");
      limparCarrinho();
      window.location.hash = "";
    });
}

async function controladorpag() {
  if (produtos.length === 0) {
    produtos = await buscarProdutos();
  }

  const rota = window.location.hash;

  if (rota === "#carrinho") {
    renderizarPaginaCarrinho();
  } else if (rota === "#finalizar") {
    renderizarPaginaFinalizar();
  } else {
    renderizarPaginaInicial(produtos);
  }
}

window.addEventListener("hashchange", controladorpag);

controladorpag();