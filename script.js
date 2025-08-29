function calculando() {
  const numero1 = parseFloat(document.getElementById("numero1").value);
  const numero2 = parseFloat(document.getElementById("numero2").value);
  const resultado = document.getElementById("resultado");

  if (!isNaN(numero1) && !isNaN(numero2)) {
    resultado.textContent = "Resultado: " + (numero1 + numero2);
  } else {
    resultado.textContent = "Digite números válidos!";
  }
}

function limpar() {
  document.getElementById("numero1").value = "";
  document.getElementById("numero2").value = "";
  document.getElementById("resultado").textContent = "";
}
