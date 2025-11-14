const API_URL = "http://localhost:3000/cafes";

export async function buscarProdutos() {
  try {
    const resposta = await fetch(API_URL);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP! status: ${resposta.status}`);
    }
    const dados = await resposta.json();
    return dados;
  } catch (erro) {
    console.error("Erro ao buscar produtos:", erro);
    return []; 
  }
}
