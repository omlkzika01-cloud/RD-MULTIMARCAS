function abrirImagem(src){
  document.getElementById("imgModal").src = src;
  document.getElementById("modalImagem").style.display = "flex";
}
function abrirImagem(src) {
  const modal = document.getElementById("modalImagem");
  const img = document.getElementById("imgModal");

  img.src = src;
  modal.style.display = "flex";
}

function fecharImagem() {
  document.getElementById("modalImagem").style.display = "none";
}
