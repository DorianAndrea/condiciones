function verificar() {
  let sticker1 = Number(document.querySelector("#sticker1").value);
  let sticker2 = Number(document.querySelector("#sticker2").value);
  let sticker3 = Number(document.querySelector("#sticker3").value);

  let total = sticker1 + sticker2 + sticker3;

  let resultado = document.querySelector("#resultado");

  if (sticker1 > 9 || sticker2 > 9 || sticker3 > 9) {
    document.querySelector("#resultado").innerHTML =
      "Cada sticker deben ser maximo 9";
    return;
  }
  if (total <= 10) {
    resultado.innerHTML = "Llevas " + total + " sticker";
  } else {
    resultado.innerHTML = "Llevas demasiados stickers";
  }
}
