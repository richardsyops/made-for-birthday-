const config = window.BIRTHDAY_CONFIG || {};
const recipient = document.getElementById("recipient-name");
const sender = document.getElementById("sender-name");
const intro = document.getElementById("intro-message");
const note = document.getElementById("secret-note");
const revealButton = document.getElementById("reveal-button");
const confettiButton = document.getElementById("confetti-button");
const memoryList = document.getElementById("memory-list");
const confettiLayer = document.getElementById("confetti-layer");

function getText(value, fallback) {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

recipient.textContent = getText(config.recipientName, "Someone special");
sender.textContent = getText(config.senderName, "Someone who cares");
intro.textContent = getText(config.intro, "A little page, made with care, for a day worth celebrating.");
note.textContent = getText(config.note, "Wishing you a beautiful birthday and a year full of good things.");

const memories = Array.isArray(config.memories) ? config.memories.slice(0, 6) : [];
memories.forEach((memory, index) => {
  if (!memory || typeof memory !== "object") return;
  const card = document.createElement("li");
  card.className = "memory-card";

  const number = document.createElement("span");
  number.className = "memory-number";
  number.textContent = "0" + (index + 1);

  const title = document.createElement("h3");
  title.textContent = getText(memory.title, "A good thing");

  const detail = document.createElement("p");
  detail.textContent = getText(memory.detail, "A little reminder worth keeping.");

  card.append(number, title, detail);
  memoryList.appendChild(card);
});

if (memoryList.children.length === 0) {
  const card = document.createElement("li");
  card.className = "memory-card";
  const title = document.createElement("h3");
  title.textContent = "A fresh chapter";
  const detail = document.createElement("p");
  detail.textContent = "More memories, more laughter and more reasons to celebrate.";
  card.append(title, detail);
  memoryList.appendChild(card);
}

revealButton.addEventListener("click", () => {
  const isOpen = revealButton.getAttribute("aria-expanded") === "true";
  revealButton.setAttribute("aria-expanded", String(!isOpen));
  note.hidden = isOpen;
  revealButton.innerHTML = isOpen ? 'Read your note <span aria-hidden="true">↗</span>' : 'Hide your note <span aria-hidden="true">↗</span>';
});

function makeConfetti() {
  const colors = ["#e9a7a0", "#d7a84d", "#a74d5a", "#8fb6a0", "#9ab6d4"];
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--drift", (Math.random() - 0.5) * 220 + "px");
    piece.style.setProperty("--fall-duration", (2.4 + Math.random() * 1.8) + "s");
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

confettiButton.addEventListener("click", () => {
  const isPressed = confettiButton.getAttribute("aria-pressed") === "true";
  confettiButton.setAttribute("aria-pressed", String(!isPressed));
  confettiButton.textContent = isPressed ? "Make a little noise ✳" : "Confetti is on ✳";
  if (!isPressed) makeConfetti();
});
