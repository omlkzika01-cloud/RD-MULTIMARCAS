let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
const lista = document.getElementById("listaCarrinho");
const totalEl = document.getElementById("total");

function render() {
  let total = 0;
  lista.innerHTML = "";
  carrinho.forEach(p => {
    total += p.preco;
    lista.innerHTML += `
    <li class="item-carrinho">
      <img src="${p.imagem}">
      <div>
        <strong>${p.nome}</strong>
        <span>${p.tamanho}</span>
      </div>
    </li>`;
  });
  totalEl.innerText = `Total: R$ ${total.toFixed(2)}`;
}
render();

function finalizarWhatsApp() {
  const nome = nomeCliente.value.trim();
  const endereco = enderecoCliente.value.trim();
  if (!nome || !endereco) return alert("Preencha nome e endereço");

  let msg = `🛍️ NOVO PEDIDO\n\n`;
  carrinho.forEach(p => msg += `• ${p.nome} (${p.tamanho})\n`);
  msg += `\n📍 ${nome}\n${endereco}`;

  window.open(`https://wa.me/5511939449778?text=${encodeURIComponent(msg)}`);
  document.getElementById("areaPix").style.display = "block";

  localStorage.setItem("minhasCompras", JSON.stringify(
    carrinho.map(p=>({...p,status:"Aguardando pagamento"}))
  ));
  localStorage.removeItem("carrinho");
}

function copiarPix(){
  navigator.clipboard.writeText("11939449778");
  alert("Chave Pix copiada!");
}
function finalizarWhatsApp() {
  const nome = document.getElementById("nomeCliente").value.trim();
  const endereco = document.getElementById("enderecoCliente").value.trim();
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  if (!nome || !endereco) {
    alert("Preencha nome e endereço.");
    return;
  }

  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }

  let mensagem = "🛍️ *NOVO PEDIDO*%0A%0A";
  let total = 0;

  carrinho.forEach(p => {
    mensagem += `• ${p.nome}%0A`;
    mensagem += `  Tamanho: ${p.tamanho}%0A`;
    mensagem += `  Preço: R$ ${p.preco.toFixed(2)}%0A%0A`;
    total += p.preco;
  });

  mensagem += `💰 *Total:* R$ ${total.toFixed(2)}%0A%0A`;
  mensagem += `👤 *Nome:* ${nome}%0A`;
  mensagem += `📍 *Endereço:* ${endereco}%0A%0A`;
  mensagem += `⏳ Status: Aguardando pagamento`;

  const telefone = "5511939449778";
  const url = `https://wa.me/${telefone}?text=${mensagem}`;

  window.open(url, "_blank");

  // marca que está aguardando pagamento
  localStorage.setItem("aguardandoPagamento", "true");

  // vai para a página de pagamento
  window.location.href = "pagamento.html";
}
