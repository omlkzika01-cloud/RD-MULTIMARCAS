const lista = document.getElementById("listaCompras");
const compras = JSON.parse(localStorage.getItem("minhasCompras")) || [];

if (!compras.length) {
  lista.innerHTML = "<p style='text-align:center'>Nenhuma compra ainda.</p>";
} else {
  compras.forEach(p => {
    lista.innerHTML += `
    <li class="item-carrinho">
      <img src="${p.imagem}">
      <div>
        <strong>${p.nome}</strong>
        <span>${p.tamanho}</span>
        <span>${p.status}</span>
      </div>
    </li>`;
  });
}
