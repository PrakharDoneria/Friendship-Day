const canvas = document.getElementById("emoji-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const emojis = ["🎉", "😄", "🧃", "✨", "🥳", "🌟", "👯‍♀️", "☕", "🍕", "📸"];
const particles = [];
const MAX_PARTICLES = 40;

function createEmoji() {
  if (particles.length >= MAX_PARTICLES) return;

  const emoji = emojis[Math.floor(Math.random() * emojis.length)];
  const bottomSpreadWidth = window.innerWidth * 0.7; // 70% bottom area
  const xStart = (window.innerWidth - bottomSpreadWidth) / 2;

  particles.push({
    emoji,
    x: xStart + Math.random() * bottomSpreadWidth,
    y: window.innerHeight + Math.random() * 30,
    size: 20 + Math.random() * 15,
    speed: 0.6 + Math.random() * 1,
    drift: (Math.random() - 0.5) * 2, // slight left/right drift
    opacity: 1,
    rotation: Math.random() * 360
  });
}

function animateEmojis() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.y -= p.speed;
    p.x += p.drift;
    p.opacity -= 0.003;
    p.rotation += 0.3;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.globalAlpha = p.opacity;
    ctx.font = `${p.size}px serif`;
    ctx.fillText(p.emoji, 0, 0);
    ctx.restore();

    if (p.opacity <= 0) {
      particles.splice(i, 1);
    }
  }

  requestAnimationFrame(animateEmojis);
}

setInterval(createEmoji, 500);
animateEmojis();

const friendshipMessages = [
  "You're the peanut butter to my jelly!",
  "Life is better with you as my friend.",
  "Cheers to endless memories and laughter!",
  "You make every day brighter.",
  "Our friendship is a treasure.",
  "Thanks for always being there for me.",
  "Happy Friendship Day to an amazing friend!",
  "Forever grateful for our friendship!",
  "Together, we’re unstoppable!",
  "Friends like you are rare and precious!"
];

function getFriendName() {
  const params = new URLSearchParams(window.location.search);
  return params.get('name') || "My Friend";
}

const friendName = getFriendName();
document.getElementById('greeting').textContent = `Happy Friendship Day, ${friendName}!`;

const messagesContainer = document.getElementById('messages');
let currentIndex = 0;

function showMessage() {
  if (currentIndex >= friendshipMessages.length) currentIndex = 0;
  const messageEl = document.createElement('div');
  messageEl.className = 'page';
  messageEl.textContent = friendshipMessages[currentIndex];
  messagesContainer.innerHTML = '';
  messagesContainer.appendChild(messageEl);

  setTimeout(() => {
    messageEl.classList.add('flip');
  }, 100);

  setTimeout(() => {
    currentIndex++;
    showMessage();
  }, 4000);
}

const music = document.getElementById('bg-music');
const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');

startBtn.addEventListener('click', () => {
  startScreen.style.display = 'none';
  music.volume = 0.4;
  music.play();
  showMessage();
});
