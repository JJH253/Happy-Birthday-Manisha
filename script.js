// Loading Screen
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading-screen").style.opacity = "0";

    setTimeout(() => {
      document.getElementById("loading-screen").style.display = "none";
    }, 800);
  }, 2500);
});

// Countdown
let countdownValue = 10;
const countdown = document.getElementById("countdown");

const countdownInterval = setInterval(() => {
  countdown.innerText = countdownValue;

  if (countdownValue <= 0) {
    clearInterval(countdownInterval);

    document.getElementById("countdown-section").classList.remove("active-section");
    document.getElementById("birthday-section").classList.add("active-section");
  }

  countdownValue--;
}, 1000);

// Show Section Function
function showSection(sectionId) {
  const sections = document.querySelectorAll("section");

  sections.forEach(section => {
    section.classList.remove("active-section");
    section.style.opacity = "0";
  });

  const nextSection = document.getElementById(sectionId);
  nextSection.classList.add("active-section");

  setTimeout(() => {
    nextSection.style.opacity = "1";
    nextSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 100);

  playClickSound();
}

// Secret Letter
function showSecretLetter() {
  const secretLetter = document.getElementById("secret-letter");

  secretLetter.innerHTML = `
    You are a very special person and you deserve all the happiness in the world.
    Keep smiling and keep shining always.
  `;

  secretLetter.style.marginTop = "15px";
  secretLetter.style.fontSize = "1rem";
  secretLetter.style.lineHeight = "1.8";
  secretLetter.style.color = "#fff";

  playClickSound();
}

// Click Sound
function playClickSound() {
  const sound = document.getElementById("click-sound");

  if (sound) {
    sound.currentTime = 0;
    sound.play();
  }
}

// Gift Box Flip Effect for Mobile and Desktop
const giftCards = document.querySelectorAll(".gift-card");

giftCards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
    playClickSound();
  });
});

// Typewriter Effect
const typewriterTexts = document.querySelectorAll(".typewriter");

typewriterTexts.forEach(text => {
  const originalText = text.innerText;
  text.innerText = "";

  let index = 0;

  function typeEffect() {
    if (index < originalText.length) {
      text.innerText += originalText.charAt(index);
      index++;
      setTimeout(typeEffect, 40);
    }
  }

  typeEffect();
});

// Auto Color Glow Effect
const glowTexts = document.querySelectorAll(".glow-text");

setInterval(() => {
  glowTexts.forEach(text => {
    const colors = ["#ff4d6d", "#ffd700", "#ff85a2", "#ffffff"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    text.style.textShadow = `0 0 20px ${randomColor}`;
  });
}, 1000);

// Simple Firework Effect in Final Section
function createFirework() {
  const finalSection = document.getElementById("final-section");

  if (!finalSection.classList.contains("active-section")) return;

  const firework = document.createElement("div");
  firework.classList.add("firework");

  firework.style.left = Math.random() * window.innerWidth + "px";
  firework.style.top = Math.random() * window.innerHeight + "px";

  finalSection.appendChild(firework);

  setTimeout(() => {
    firework.remove();
  }, 1000);
}

setInterval(createFirework, 500);

// Prevent Zoom on Double Tap for Mobile
let lastTouchEnd = 0;

document.addEventListener("touchend", function (event) {
  const now = (new Date()).getTime();

  if (now - lastTouchEnd <= 300) {
    event.preventDefault();
  }

  lastTouchEnd = now;
}, false);

// Smooth Fade Effect on Sections
document.querySelectorAll("section").forEach(section => {
  section.style.transition = "opacity 0.8s ease";
});