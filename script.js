const phrases = [
  "Contigo, hasta el silencio sabe a hogar.",
  "Eres la razón por la que sonrío sin motivo.",
  "Mi lugar favorito sigue siendo a tu lado.",
  "Amarte es elegirte en cada universo.",
  "Tus ojos hacen que el mundo se calme.",
  "Si el amor tuviera nombre, sería el tuyo.",
  "Eres mi casualidad más bonita.",
  "A tu lado, todo parece posible.",
  "Cada latido susurra tu nombre.",
  "Tú haces que los días ordinarios brillen."
];

const titles = [
  "Eres mi lugar favorito",
  "Mi casualidad más bonita",
  "Siempre tú",
  "Mi persona favorita",
  "Contigo todo florece"
];

const title = document.querySelector("#title");
const quote = document.querySelector("#quote");
const message = document.querySelector(".message");
const nextButton = document.querySelector("#next");
const flower = document.querySelector("#flower");
const petals = document.querySelector("#petals");

let phraseIndex = 0;
let titleIndex = 0;

function showNext() {
  phraseIndex = (phraseIndex + 1) % phrases.length;
  titleIndex = (titleIndex + 1) % titles.length;

  message.classList.add("changing");
  window.setTimeout(() => {
    title.textContent = titles[titleIndex];
    quote.textContent = `“${phrases[phraseIndex]}”`;
    message.classList.remove("changing");
  }, 180);

  flower.classList.remove("bloom");
  void flower.offsetWidth;
  flower.classList.add("bloom");
  addPetalBurst(7);
}

function addPetalBurst(count) {
  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.style.left = `${10 + Math.random() * 80}%`;
    petal.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
    petal.style.animationDuration = `${5 + Math.random() * 5}s`;
    petal.style.animationDelay = `${Math.random() * .8}s`;
    petals.append(petal);
    petal.addEventListener("animationend", () => petal.remove());
  }
}

nextButton.addEventListener("click", showNext);
flower.addEventListener("click", showNext);

window.setInterval(() => addPetalBurst(1), 1600);
