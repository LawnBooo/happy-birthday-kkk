const music = document.getElementById('bg-music');
const btn = document.getElementById('music-toggle');
const icon = document.getElementById('music-icon');

let isPlaying = false;

btn.addEventListener('click', () => {
  if (!isPlaying) {
    music.play();
    icon.src = 'assets/img/volume-down-fill.png';
  } else {
    music.pause();
    icon.src = 'assets/img/volume-mute-fill.png';
  }

  isPlaying = !isPlaying;
});

const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');

let w, h;
const confettiCount = 120;
const confetti = [];

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

function random(min, max) {
  return Math.random() * (max - min) + min;
}

for (let i = 0; i < confettiCount; i++) {
  confetti.push({
    x: random(0, w),
    y: random(-h, 0),
    size: random(4, 8),
    speed: random(1, 3),
    opacity: random(0.2, 0.6),
    color: `rgba(255, 255, 255, ${random(0.2, 0.6)})`
  });
}

function draw() {
  ctx.clearRect(0, 0, w, h);

  confetti.forEach(c => {
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.size, 0, Math.PI * 2);
    ctx.fill();

    c.y += c.speed;
    if (c.y > h) {
      c.y = -10;
      c.x = random(0, w);
    }
  });

  requestAnimationFrame(draw);
}

draw();