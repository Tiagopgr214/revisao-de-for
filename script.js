function ex1() {
  const n = parseInt(prompt("Digite um número:"));
  let res = "";
  for (let i = 1; i <= n; i++) res += i + " ";
  mostrar(res);
}

function ex2() {
  const n = parseInt(prompt("Digite um número:"));
  let soma = 0;
  for (let i = 1; i <= n; i++) soma += i;
  mostrar("Soma: " + soma);
}

function ex3() {
  const n = parseInt(prompt("Digite um número:"));
  let res = "";
  for (let i = 2; i <= n; i += 2) res += i + " ";
  mostrar(res);
}

function ex4() {
  const n = parseInt(prompt("Digite um número:"));
  let res = "";
  for (let i = 1; i <= 10; i++) res += `${n} x ${i} = ${n * i}\n`;
  mostrar(res);
}

function ex5() {
  let soma = 0;
  for (let i = 1; i <= 5; i++) {
    soma += parseFloat(prompt(`Digite o ${i}º número:`));
  }
  mostrar("Média: " + (soma / 5));
}

function ex6() {
  const n = parseInt(prompt("Digite um número:"));
  let res = "";
  for (let i = n; i >= 1; i--) res += i + " ";
  mostrar(res);
}

function ex7() {
  const n = parseInt(prompt("Digite um número:"));
  let fat = 1;
  for (let i = 1; i <= n; i++) fat *= i;
  mostrar(`${n}! = ${fat}`);
}

function ex8() {
  const a = parseInt(prompt("Digite o primeiro número:"));
  const b = parseInt(prompt("Digite o segundo número:"));
  let res = "";
  for (let i = a; i <= b; i++) {
    if (i % 2 !== 0) res += i + " ";
  }
  mostrar(res);
}

function ex9() {
  let maior = -Infinity;
  for (let i = 1; i <= 5; i++) {
    const num = parseFloat(prompt(`Digite o ${i}º número:`));
    if (num > maior) maior = num;
  }
  mostrar("Maior número: " + maior);
}

function ex10() {
  const n = parseInt(prompt("Quantos termos da sequência de Fibonacci?"));
  let a = 0, b = 1, res = "";
  for (let i = 0; i < n; i++) {
    res += a + " ";
    [a, b] = [b, a + b];
  }
  mostrar(res);
}

function mostrar(texto) {
  document.getElementById("resultado").innerText = texto;
}
