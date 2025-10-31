function calcular() {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value) / 100;

  const imc = peso / (altura * altura);
  document.getElementById("imc").textContent = imc.toFixed(2);

  const dobras = [
    "peitoral", "abdomem", "triceps", "subescapular", "supra", "coxa", "axilar"
  ].map(id => parseFloat(document.getElementById(id).value) || 0);

  const soma = dobras.reduce((a, b) => a + b, 0);
  const idade = parseFloat(document.getElementById("idade").value);

  const densidade = 1.112 - 0.00043499 * soma + 0.00000055 * soma ** 2 - 0.00028826 * idade;
  const gordura = (495 / densidade) - 450;

  document.getElementById("gordura").textContent = gordura.toFixed(2) + "%";

  const massaGorda = peso * (gordura / 100);
  const massaMagra = peso - massaGorda;

  document.getElementById("massaGorda").textContent = massaGorda.toFixed(2) + " kg";
  document.getElementById("massaMagra").textContent = massaMagra.toFixed(2) + " kg";
}