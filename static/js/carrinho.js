const CARRINHO_KEY = "carrinhoCafeteria";

function buscarCarrinho() {
  const carrinho = localStorage.getItem(CARRINHO_KEY);
  return carrinho ? JSON.parse(carrinho) : [];
}


function salvarCarrinho(carrinho) {
  localStorage.setItem(CARRINHO_KEY, JSON.stringify(carrinho));
}

export function adicionarAoCarrinho(produto) {
  const carrinho = buscarCarrinho();
  const produtoExistente = carrinho.find((item) => item.id === produto.id);

  if (produtoExistente) {
    produtoExistente.quantidade += 1;
  } else {
    carrinho.push({ ...produto, quantidade: 1 });
  }

  salvarCarrinho(carrinho);
}

export function removerDoCarrinho(produtoId) {
  let carrinho = buscarCarrinho();
  const produtoExistente = carrinho.find((item) => item.id === produtoId);

  if (produtoExistente) {
    produtoExistente.quantidade -= 1;
    if (produtoExistente.quantidade <= 0) {
      carrinho = carrinho.filter((item) => item.id !== produtoId);
    }
  }

  salvarCarrinho(carrinho);
}

export function limparCarrinho() {
  localStorage.removeItem(CARRINHO_KEY);
}

export function buscarItensCarrinho() {
  return buscarCarrinho();
}

export function buscarContagemItensCarrinho() {
  return buscarCarrinho().reduce((total, item) => total + item.quantidade, 0);
}

export function removerProdutoInteiro(produtoId) {
  let carrinho = buscarCarrinho();
  carrinho = carrinho.filter((item) => item.id !== produtoId);
  salvarCarrinho(carrinho);
}