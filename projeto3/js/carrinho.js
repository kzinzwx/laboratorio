function removerProdutoDoCarrinho(id) {
  // console.log(id);
  document.getElementById(`linha-${id}`).remove();
}
document.addEventListener("DOMContentLoaded", function () {
  let carrinho = JSON.parse(localStorage.getItem("carrinho"));
  // console.table(carrinho);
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
                <button class="btn btn-light">
                  <i class="fa-solid fa-minus"></i>
                </button>
                <button class="btn btn-light">${produto.quantidade}</button>
                <button class="btn btn-light">
                  <i class="fa-solid fa-plus"></i>
                </button>
              </td>
              <td class="text-center">R$ ${produto.preco.toLocaleString(
                "pt-BR",
                {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                },
              )}</td>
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
});
