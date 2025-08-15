// Lista de emojis que caerán
const emojis = ["🎬", "🎮", "🍿", "⚔", "👻"];

function crearEmoji() {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    // Posición aleatoria horizontal
    emoji.style.left = Math.random() * window.innerWidth + "px";

    // Tamaño aleatorio
    const size = Math.random() * 20 + 20; // entre 20px y 40px
    emoji.style.fontSize = size + "px";

    // Duración aleatoria de caída
    const duration = Math.random() * 3 + 3; // entre 3s y 6s
    emoji.style.animationDuration = duration + "s";

    document.body.appendChild(emoji);

    // Eliminar emoji cuando termine de caer
    setTimeout(() => {
        emoji.remove();
    }, duration * 1000);
}

// Crear un emoji nuevo cada 500ms
setInterval(crearEmoji, 500);
