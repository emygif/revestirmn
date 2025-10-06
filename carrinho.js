let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function atualizarCarrinho() {
  let lista = document.getElementById("lista-carrinho");
  let total = 0;
  let qtd = 0;

  lista.innerHTML = "";

  carrinho.forEach((produto, index) => {
    total += produto.preco * produto.quantidade;
    qtd += produto.quantidade;

    lista.innerHTML += `
      <div class="item-carrinho">
        <input type="checkbox" checked>
        <img src="${produto.imagem}" alt="${produto.nome}">
        <div class="item-info">
          <p><strong>${produto.nome}</strong></p>
          <p>R$ ${produto.preco.toFixed(2)}</p>
        </div>
        <button class="lixeira" onclick="removerDoCarrinho(${index})">
          <i class="uil uil-trash-alt"></i>
        </button>
      </div>
    `;
  });

  document.getElementById("total").innerText = "R$ " + total.toFixed(2);
  document.getElementById("qtd-itens").innerText = qtd;

  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function removerDoCarrinho(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

atualizarCarrinho();
