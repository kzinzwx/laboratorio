function removerProdutoDoCarrinho(id) {
  // console.log(id);
  let confirmacao = window.confirm(
    "Deseja realmente excluir este produto do carrinho?",
  );
  //console.log(confirmacao);
  if (confirmacao) {
    let carrinho = JSON.parse(localStorage.getItem("carrinho"));
    console.table(carrinho);
    carrinho = carrinho.filter((produto) => produto.id !== id);
    console.table(carrinho);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    document.getElementById(`linha-${id}`).remove();
    if (carrinho.length === 0) {
      document.getElementById("corpo-tabela").innerHTML = `
<tr>
<td colspan="5" style="text-align:center">
Carrinho vazio!
</td>
</tr>
`;
    }
    atualizarContadorDeProdutoNoCarrinho();
  }
}
function quantidadeDoProdutoNoCarrinho(id) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  let produto = carrinho.find((produto) => produto.id === id);
  console.log(produto);
  return produto.quantidade;
}
function atualizaQuantidadeDoProdutoNaLinha(id) {
  document.getElementById(`quantidade-produto-${id}`).textContent =
    quantidadeDoProdutoNoCarrinho(id);
}
function atualizaTotalDoProdutoNaLinha(id) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  let produto = carrinho.find((produto) => produto.id === id);
  let precoTotal = (produto.preco * produto.quantidade)
    .toFixed(2)
    .replace(".", ",");
  //console.log(precoTotal);
  document.getElementById(`total-produto-${id}`).textContent =
    "R$ " + precoTotal;
}
function aumentaQuantidadeDoProdutoNoCarrinho(id) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  let produto = carrinho.find((produto) => produto.id === id);
  if (produto) {
    produto.quantidade += 1;
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizarContadorDeProdutoNoCarrinho();
    atualizaTotalDoProdutoNaLinha(id);
    atualizaQuantidadeDoProdutoNaLinha(id);
  }
}
function diminuiQuantidadeDoProdutoNoCarrinho(id) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  let produto = carrinho.find((produto) => produto.id === id);
  if (produto && produto.quantidade > 1) {
    produto.quantidade -= 1;
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizarContadorDeProdutoNoCarrinho();
    atualizaTotalDoProdutoNaLinha(id);
    atualizaQuantidadeDoProdutoNaLinha(id);
  }
}
document.addEventListener("DOMContentLoaded", function () {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  // console.table(carrinho);
  if (carrinho.length === 0) {
    document.getElementById("corpo-tabela").innerHTML = `
<tr>
<td colspan="5" style="text-align:center">
Carrinho vazio!
</td>
</tr>
`;
  } else {
    let precoTotal = 0; 
    let html = "";
    carrinho.forEach(function (produto) {
      precoTotal+=produto.preco*produto.quantidade;
      // console.log(produto);
      html += `
        <tr id="linha-${produto.id}">
        <td class="d-flex align-items-center">
        <img
        src="./img/${produto.imagem}"
        alt="Borrifador"
        style="width: 75px"
        />
        <span> ${produto.nome} </span>
        </td>
        <td class="text-center">
        <button class="btn btn-light" onclick="diminuiQuantidadeDoProdutoNoCarrinho(${produto.id})">
        <i class="fa-solid fa-minus"></i>
        </button>
        <button class="btn btn-light" id="quantidade-produto-${produto.id}">${produto.quantidade}</button>
        <button class="btn btn-light" onclick="aumentaQuantidadeDoProdutoNoCarrinho(${produto.id})">
        <i class="fa-solid fa-plus"></i>
        </button>
        </td>
        <td class="text-center">R$ ${produto.preco.toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}</td>
        <td class="text-center" id="total-produto-${produto.id}">R$ ${(
          produto.quantidade * produto.preco
        ).toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}</td>
        <td class="text-center">
        <button class="btn btn-warning" onclick="removerProdutoDoCarrinho(${produto.id})">
        <i class="fa-solid fa-xmark"></i>
        </button>
        </td>
        </tr>
        `;
    });
    html += `<tr>`;
    html += `<td colspan="3" class="text-end">`;
    html += `Total`;
    html += `</td>`;
    html += `<td class="text-center">`;
    html += `R$ ${precoTotal.toFixed(2).replace('.',',')}`;
    html += `</td>`;
    html += `</tr>`;
    document.getElementById("corpo-tabela").innerHTML = html;
  }
});
