const envelope = document.getElementById("envelope");
const card = document.getElementById("card");
const message = "Te amo, Minha Princesa <3";
let heartInterval;

function toggleEnvelope() {
  envelope.classList.toggle("open");

  if (envelope.classList.contains("open")) {
    // Mostra mensagem
    card.innerHTML = "";
    [...message].forEach((char, i) => {
      const span = document.createElement("span");
      span.textContent = char;
      span.style.animationDelay = `${i * 0.05}s`;
      card.appendChild(span);
    });

    // Começa a soltar corações continuamente
    heartInterval = setInterval(() => {
      createHeart();
    }, 300);

    // vibração em celulares (quando suportado)
    if (navigator.vibrate) {
      navigator.vibrate(150);
    }
  } else {
    card.innerHTML = "";
    clearInterval(heartInterval); // Para os corações
  }
}

envelope.addEventListener("click", toggleEnvelope);
envelope.addEventListener("touchstart", toggleEnvelope); // suporte mobile

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";

  // posição aleatória
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.bottom = "0px";
  heart.style.fontSize = 15 + Math.random() * 25 + "px";

  document.body.appendChild(heart);

  // remove após animação
  setTimeout(() => {
    heart.remove();
  }, 4000);
}
