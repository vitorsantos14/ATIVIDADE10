function calcular(operacao) {
  const n1 = document.getElementById("numero1").value;
  const n2 = document.getElementById("numero2").value;
  const resultado = document.getElementById("resultado");


  if (n1 === "" || n2 === "") {
    resultado.style.color = "red";
    resultado.textContent = "Por favor, preencha os dois números.";
    return;
  }

  const num1 = parseFloat(n1);
  const num2 = parseFloat(n2);

  if (isNaN(num1) || isNaN(num2)) {
    resultado.style.color = "red";
    resultado.textContent = " Valores inválidos! Digite apenas números.";
    return;
  }

  let res;
  switch (operacao) {
    case "soma":
      res = num1 + num2;
      break;
    case "subtracao":
      res = num1 - num2;
      break;
    case "multiplicacao":
      res = num1 * num2;
      break;
    case "divisao":
      if (num2 === 0) {
        resultado.style.color = "red";
        resultado.textContent = "Não é possível dividir por zero.";
        return;
      }
      res = num1 / num2;
      break;
    case "potencia":
      res = Math.pow(num1, num2);
      break;
    case "resto":
      if (num2 === 0) {
        resultado.style.color = "red";
        resultado.textContent = "Não existe resto de divisão por zero.";
        return;
      }
      res = num1 % num2;
      break;
  }

  resultado.style.color = "green";
  resultado.textContent = `Resultado: ${res}`;
}
