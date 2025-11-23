/* ============================
   MATRIX ANIMATION
============================ */
const c = document.getElementById("matrixCanvas");
const ctx = c.getContext("2d");

c.height = window.innerHeight;
c.width = window.innerWidth;

let symbols = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@!%&";
symbols = symbols.split("");

let fontSize = 14;
let columns = c.width / fontSize;

let drops = [];
for (let i = 0; i < columns; i++) drops[i] = 1;

function drawMatrix() {
  ctx.fillStyle = "rgba(0,0,0,0.06)";
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = "#00ff7f";
  ctx.font = fontSize + "px monospace";

  drops.forEach((y, i) => {
    const text = symbols[Math.floor(Math.random() * symbols.length)];
    ctx.fillText(text, i * fontSize, y * fontSize);

    if (y * fontSize > c.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  });
}

setInterval(drawMatrix, 40);

/* ============================
   GENERADOR DE CONTRASEÑAS
============================ */
const inputPw = document.getElementById("inputPw");
const lengthSelect = document.getElementById("pwLen");
const btnGen = document.getElementById("btnGen");

btnGen.onclick = () => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*/?";
  let result = "";
  let len = parseInt(lengthSelect.value);

  for (let i = 0; i < len; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }

  inputPw.value = result;
};

/* ============================
   EVALUAR FUERZA
============================ */
const btnEval = document.getElementById("btnEval");
const bar = document.getElementById("strength").querySelector("i");
const text = document.getElementById("strengthText");

btnEval.onclick = () => {
  const pw = inputPw.value.trim();
  let score = 0;

  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (pw.length >= 16) score++;

  if (score <= 1) {
    bar.style.width = "20%";
    bar.style.background = "red";
    text.innerText = "Estado: Muy débil";
  } else if (score === 2) {
    bar.style.width = "40%";
    bar.style.background = "orange";
    text.innerText = "Estado: Débil";
  } else if (score === 3) {
    bar.style.width = "60%";
    bar.style.background = "yellow";
    text.innerText = "Estado: Medio";
  } else if (score === 4) {
    bar.style.width = "80%";
    bar.style.background = "lightgreen";
    text.innerText = "Estado: Fuerte";
  } else {
    bar.style.width = "100%";
    bar.style.background = "#00ff7f";
    text.innerText = "Estado: Muy fuerte";
  }
};

/* ============================
   COPIAR
============================ */
const btnCopy = document.getElementById("btnCopy");

btnCopy.onclick = () => {
  if (inputPw.value.trim() === "") return;

  navigator.clipboard.writeText(inputPw.value);
  btnCopy.innerText = "Copiado ✔";

  setTimeout(() => (btnCopy.innerText = "Copiar"), 1200);
};
