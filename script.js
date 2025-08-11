const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

// Ajustar tamaño del canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Caracteres del efecto matrix romántico
const romanticChars = "♥ TE AMO ♥ 💖 💕 💘 💓 💗 💞 💝 AMOR ♥";
const charsArray = romanticChars.split("");

const fontSize = 18;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff69b4";
    ctx.font = fontSize + "px Arial";

    for (let i = 0; i < drops.length; i++) {
        const text = charsArray[Math.floor(Math.random() * charsArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 50);

// Frases románticas
const frases = [
    "Eres mi lugar favorito 💖",
    "Contigo todo es mejor 💕",
    "Mi corazón late por ti 💓",
    "Siempre juntos 💞",
    "Eres mi sueño hecho realidad 💝"
];

const romanticText = document.getElementById("romanticText");
let fraseIndex = 0;

function cambiarFrase() {
    romanticText.textContent = frases[fraseIndex];
    fraseIndex = (fraseIndex + 1) % frases.length;
}
setInterval(cambiarFrase, 4000);
cambiarFrase();

// Función de explosión de corazones
function explosionCorazones(x, y) {
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.textContent = "💖";
        heart.style.left = x + "px";
        heart.style.top = y + "px";
        heart.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
        heart.style.setProperty("--y", (Math.random() * 200 - 100) + "px");
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
}

// Evento click en el texto romántico
romanticText.addEventListener("click", () => {
    const rect = romanticText.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    explosionCorazones(centerX, centerY);
});
