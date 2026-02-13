let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
let produtoAtual = null;

const modal = document.getElementById("modalProduto");
const nomeEl = document.getElementById("modalNomeProduto");
const precoEl = document.getElementById("modalPrecoProduto");
const cartCount = document.getElementById("cartCount");

function abrirModalProduto(nome, preco, imagem) {
  const isBone = nome.toLowerCase().includes("boné");

  produtoAtual = { nome, preco, imagem, isBone };

  nomeEl.innerText = nome;
  precoEl.innerText = `R$ ${preco.toFixed(2)}`;

  const tamanhos = document.querySelector(".tamanhos");
  const tamanhoUnico = document.querySelector(".tamanho-unico");

  if (isBone) {
    if (tamanhos) tamanhos.style.display = "none";
    if (tamanhoUnico) tamanhoUnico.style.display = "flex";
  } else {
    if (tamanhos) tamanhos.style.display = "flex";
    if (tamanhoUnico) tamanhoUnico.style.display = "none";
  }

  modal.style.display = "flex";
}

function fecharModalProduto() {
  modal.style.display = "none";
}

function addCarrinho(tamanho) {
  if (produtoAtual.isBone) {
    tamanho = "Único";
  }

  carrinho.push({ ...produtoAtual, tamanho });
  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  animarProdutoCarrinho(produtoAtual.imagem);
  atualizarBadge();
  fecharModalProduto();
}

function atualizarBadge() {
  if (cartCount) cartCount.innerText = carrinho.length;
}

function animarProdutoCarrinho(imagem) {
  const img = document.createElement("img");
  img.src = imagem;
  img.className = "fly-img";
  document.body.appendChild(img);

  setTimeout(() => img.classList.add("fly"), 50);
  setTimeout(() => img.remove(), 900);
}

function filtrar(tipo) {
  document.querySelectorAll(".card").forEach(card => {
    card.style.display =
      tipo === "todos" || card.classList.contains(tipo)
        ? "block"
        : "none";
  });
}

atualizarBadge();
