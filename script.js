// ====== Personaliza aquí ======
const noviaNombre = "Mi amor"; // cambia esto si quieres
const finalMensaje = "Te amo. Y lo mejor de todo es que esto solo acaba de empezar."; // cambia si quieres

document.getElementById("name").textContent = noviaNombre;
document.getElementById("finalText").textContent = finalMensaje;

// ====== Typewriter ======
let typingTimer = null;

function typeWriter(el, text, speed = 26, onDone = null) {
  clearInterval(typingTimer);
  el.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(typingTimer);
      if (onDone) onDone();
    }
  }, speed);
}

const msgEl = document.getElementById("message");
const msgText = msgEl.dataset.text;

const counterSection = document.getElementById("counter");

function revealCounter(){
  // aparece SOLO cuando termina el texto
  counterSection.classList.remove("hidden");
  // forzamos reflow y activamos transición
  void counterSection.offsetWidth;
  counterSection.classList.add("show");
}

// iniciar escritura y luego mostrar contador
typeWriter(msgEl, msgText, 26, () => {
  revealCounter();
  startCounter(); // empieza a contar al mostrarse
});

document.getElementById("replay").addEventListener("click", () => {
  counterSection.classList.remove("show");
  counterSection.classList.add("hidden");
  typeWriter(msgEl, msgText, 26, () => {
    revealCounter();
    startCounter();
  });
});

// ====== Contador desde 07/03/2025 ======
let counterInterval = null;

function pad2(n){ return String(n).padStart(2, "0"); }

function startCounter(){
  // evitamos intervalos duplicados al darle a replay
  if (counterInterval) clearInterval(counterInterval);

  // Fecha inicio: 7 marzo 2025 (formato seguro)
  const start = new Date(2025, 2, 7, 0, 0, 0); // (mes 2 = marzo)

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minsEl = document.getElementById("mins");
  const secsEl = document.getElementById("secs");
  const exactLine = document.getElementById("exactLine");

  function tick(){
    const now = new Date();
    let diffMs = now - start;
    if (diffMs < 0) diffMs = 0;

    const totalSec = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    daysEl.textContent = days;
    hoursEl.textContent = pad2(hours);
    minsEl.textContent = pad2(mins);
    secsEl.textContent = pad2(secs);

    exactLine.textContent =
      `Inicio: 07/03/2025 · Ahora: ${pad2(now.getDate())}/${pad2(now.getMonth()+1)}/${now.getFullYear()} ${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
  }

  tick();
  counterInterval = setInterval(tick, 1000);
}

// ====== Modal sorpresa ======
const modal = document.getElementById("modal");
document.getElementById("surprise").addEventListener("click", () => {
  modal.classList.add("showModal");
  modal.setAttribute("aria-hidden", "false");
});
document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("showModal");
  modal.setAttribute("aria-hidden", "true");
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("showModal");
    modal.setAttribute("aria-hidden", "true");
  }
});

// ====== Corazones azules (canvas) ======
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");

function resize(){
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resize);
resize();

function rand(min, max){ return Math.random() * (max - min) + min; }

const hearts = Array.from({ length: 26 }, () => ({
  x: rand(0, window.innerWidth),
  y: rand(0, window.innerHeight),
  s: rand(10, 22),
  v: rand(0.35, 1.05),
  a: rand(0.30, 0.75),
  drift: rand(-0.35, 0.35)
}));

function drawHeart(x, y, size, alpha){
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(size/22, size/22);

  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(0, -2, -12, -2, -12, 6);
  ctx.bezierCurveTo(-12, 14, 0, 18, 0, 24);
  ctx.bezierCurveTo(0, 18, 12, 14, 12, 6);
  ctx.bezierCurveTo(12, -2, 0, -2, 0, 6);
  ctx.closePath();

  const grad = ctx.createLinearGradient(-12, -2, 12, 24);
  grad.addColorStop(0, "rgba(58,168,255,1)");   // azul
  grad.addColorStop(1, "rgba(120,211,255,1)");  // azul claro
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.restore();
}

function animate(){
  ctx.clearRect(0,0, window.innerWidth, window.innerHeight);

  for (const h of hearts){
    drawHeart(h.x, h.y, h.s, h.a);
    h.y -= h.v;
    h.x += h.drift;

    if (h.y < -40){
      h.y = window.innerHeight + 40;
      h.x = rand(0, window.innerWidth);
      h.s = rand(10, 22);
      h.v = rand(0.35, 1.05);
      h.a = rand(0.30, 0.75);
      h.drift = rand(-0.35, 0.35);
    }
    if (h.x < -50) h.x = window.innerWidth + 50;
    if (h.x > window.innerWidth + 50) h.x = -50;
  }

  requestAnimationFrame(animate);
}
animate();
