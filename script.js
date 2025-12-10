const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function drawStars() {
  for (let i = 0; i < 100; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
  }
}

drawStars();

document.getElementById('playBtn').addEventListener('click', () => {
  alert('¡Te amo hasta la última estrella! 💫');
});