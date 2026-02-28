function verificarPassword() {

  let d1 = document.querySelector("#digito1").value;
  let d2 = document.querySelector("#digito2").value;
  let d3 = document.querySelector("#digito3").value;

  let password = d1 + d2 + d3;

  let mensaje = document.querySelector("#mensaje");

  if (password === "911") {
    mensaje.innerHTML = "password 1 correcto";
  }
  else if (password === "714") {
    mensaje.innerHTML = "password 2 correcto";
  }
  else {
    mensaje.innerHTML = "password incorrecto";
  }
}