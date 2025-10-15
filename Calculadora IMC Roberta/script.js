function calcularIMC() {
  // Pegando valores dos inputs
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);

  // Verificação básica
  if (isNaN(peso) || isNaN(altura) || altura <= 0) {
    document.getElementById("resultado").innerText = "Por favor, insira valores válidos.";
    document.getElementById("classificacao").innerText = "";
    return;
  }

  // Cálculo do IMC
  let imc = peso / (altura * altura);

  // Exibir o valor do IMC
  document.getElementById("resultado").innerText = "Seu IMC é: " + imc.toFixed(2);

  // Classificação
  let classificacao = "";
  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 24.9) {
    classificacao = "Peso normal";
  } else if (imc < 29.9) {
    classificacao = "Sobrepeso";
  } else if (imc < 34.9) {
    classificacao = "Obesidade Grau I";
  } else if (imc < 39.9) {
    classificacao = "Obesidade Grau II";
  } else {
    classificacao = "Obesidade Grau III";
  }

  document.getElementById("classificacao").innerText = "Classificação: " + classificacao;
}
