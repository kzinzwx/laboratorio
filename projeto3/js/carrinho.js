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
  }
}
function aumentaQuantidadeDoProdutoNoCarrinho(id) {
  console.log(id);
}
function diminuiQuantidadeDoProdutoNoCarrinho(id) {
  console.log(id);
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
    let html = "";
    carrinho.forEach(function (produto) {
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
        <button class="btn btn-light">${produto.quantidade}</button>
        <button class="btn btn-light" onclick="aumentaQuantidadeDoProdutoNoCarrinho(${produto.id})">
        <i class="fa-solid fa-plus"></i>
        </button>
        </td>
        <td class="text-center">R$ ${produto.preco.toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}</td>
        <td class="text-center">R$ ${(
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
    document.getElementById("corpo-tabela").innerHTML = html;
  }
});
