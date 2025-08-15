// =============================
// Toggle "Sobre mí"
// =============================
(function () {
    const btn = document.getElementById("sobreMiBtn");
    const box = document.getElementById("sobreMiTexto");

    if (btn && box) {
        btn.addEventListener("click", () => {
            const visible = getComputedStyle(box).display !== "none";
            box.style.display = visible ? "none" : "block";
        });
    }
})();

// =============================
// Botón de Discord con advertencia
// =============================
(function () {
    const discordBtn = document.getElementById("discordBtn");
    if (discordBtn) {
        discordBtn.addEventListener("click", (e) => {
            e.preventDefault(); // Evita que vaya directo
            alert("⚠️ Cuidado... aquí espantan 👻");
            setTimeout(() => {
                window.location.href = "https://discord.gg/HqFVNDFF";
            }, 2500); // Espera 2.5 segundos antes de ir al Discord
        });
    }
})();

// =============================
// Lluvia de Emojis
// =============================
(function () {
    const emojis = ["💖", "✨", "🌸", "⭐", "💎"];
    const cantidad = 24;
    const minDur = 4;
    const maxDur = 8;
    const minSize = 18;
    const maxSize = 34;
    const retrasoMax = 5;

    for (let i = 0; i < cantidad; i++) {
        const el = document.createElement("div");
        el.className = "emoji";
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left = Math.random() * 100 + "vw";

        const size = Math.floor(Math.random() * (maxSize - minSize + 1)) + minSize;
        el.style.fontSize = size + "px";

        const dur = (Math.random() * (maxDur - minDur) + minDur).toFixed(2);
        const delay = (Math.random() * retrasoMax).toFixed(2);
        el.style.animationDuration = dur + "s";
        el.style.animationDelay = delay + "s";

        document.body.appendChild(el);
    }
})();
