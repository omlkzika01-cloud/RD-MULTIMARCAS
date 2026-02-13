const lista = document.getElementById("listaPagamento");
const totalEl = document.getElementById("totalPagamento");

const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
let total = 0;

carrinho.forEach(p => {
  total += p.preco;
  lista.innerHTML += `
    <li class="item-carrinho">
      <img src="${p.imagem}">
      <div>
        <strong>${p.nome}</strong>
        <span>Tamanho: ${p.tamanho}</span>
      </div>
    </li>
  `;
});

totalEl.innerHTML = `<strong>Total: R$ ${total.toFixed(2)}</strong>`;

function copiarPix() {
  navigator.clipboard.writeText("55517365809");
  alert("Chave Pix copiada!");
}

function confirmarPagamento() {
  const sucesso = document.getElementById("sucessoPagamento");

  sucesso.style.display = "flex";

  const compras = JSON.parse(localStorage.getItem("minhasCompras")) || [];

  carrinho.forEach(p => {
    compras.push({
      ...p,
      status: "Pago",
      data: new Date().toLocaleDateString()
    });
  });

  localStorage.setItem("minhasCompras", JSON.stringify(compras));
  localStorage.removeItem("carrinho");

  setTimeout(() => {
    window.location.href = "minhas-compras.html";
  }, 2500);
}
function confirmarPagamento() {
  const botao = document.querySelector(".btn-confirmar");
  const sucesso = document.getElementById("sucesso");

  // Desativa botão
  if (botao) {
    botao.disabled = true;
    botao.innerText = "Processando...";
    botao.style.opacity = "0.6";
  }

  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  const compras = JSON.parse(localStorage.getItem("minhasCompras")) || [];

  carrinho.forEach(p => {
    compras.push({
      ...p,
      status: "Aguardando envio",
      data: new Date().toLocaleDateString()
    });
  });

  localStorage.setItem("minhasCompras", JSON.stringify(compras));
  localStorage.removeItem("carrinho");
  localStorage.removeItem("aguardandoPagamento");

  // Mostra animação de sucesso
  sucesso.style.display = "flex";

  // Redireciona depois da animação
  setTimeout(() => {
    window.location.href = "minhas-compras.html";
  }, 2500);
}
