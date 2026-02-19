const progressBar = document.getElementById("progressBar");
const percentText = document.getElementById("percent");
const statusText = document.getElementById("status");

let progress = 0;

const statusMessages = [
    "Conectando ao servidor...",
    "Carregando mapa...",
    "Sincronizando jogadores...",
    "Preparando equipamentos...",
    "Aguardando outros jogadores...",
    "Iniciando partida..."
];

function updateLoading() {
    if (progress < 100) {
        progress += Math.random() * 3;
        progressBar.style.width = progress + "%";
        percentText.textContent = Math.floor(progress) + "%";

        if (Math.random() < 0.1) {
            statusText.textContent =
                statusMessages[Math.floor(Math.random() * statusMessages.length)];
        }

        createParticle();
        setTimeout(updateLoading, 120);
    } else {
        percentText.textContent = "100%";
        statusText.textContent = "Pronto para a batalha!";
    }
}

updateLoading();

/* Criar partículas */
function createParticle() {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.left = Math.random() * window.innerWidth + "px";
    particle.style.animationDuration = (Math.random() * 3 + 2) + "s";
    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 5000);
}

setInterval(createParticle, 200);
 






