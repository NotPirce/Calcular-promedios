function calcularPromedio() {
  let nota1 = parseFloat(document.getElementById("nota1").value);
  let nota2 = parseFloat(document.getElementById("nota2").value);
  let nota3 = parseFloat(document.getElementById("nota3").value);
  let nota4 = parseFloat(document.getElementById("nota4").value);

  if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)) {
    document.getElementById("resultado").innerHTML =
      "⚠️ Por favor, ingrese todas las notas.";

    return;
  }

  let promedio = (nota1 + nota2 + nota3 + nota4) / 4;

  document.getElementById("resultado").innerHTML = "Promedio :" + promedio;
}
