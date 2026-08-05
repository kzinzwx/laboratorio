//console.log(document.head);
//console.log(document.getElementById('hamburguer'));
document.getElementById("hamburguer").addEventListener("click", function () {
  document.getElementById("menu").classList.toggle("d-none");
});
function adicionaProdutoNoCarrinho(id, nome, preco, imagem) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let produtoExistente = carrinho.find((produto) => produto.id === id);
  if (produtoExistente) {
    produtoExistente.quantidade++;
  } else {
    let produto = { id, nome, preco, imagem, quantidade: 1 };
    carrinho.push(produto);
  }
  carrinho = JSON.stringify(carrinho);
  localStorage.setItem("carrinho", carrinho);
}
