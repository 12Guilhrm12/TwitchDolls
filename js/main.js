const canvas = document.getElementById("overlay");
const ctx = canvas.getContext("2d");

// Objeto para guardar todos os Dolls
const dolls = {};

const dollConfig = {
    "12guilhrm12"                : { walkFrames: 2 },
    "lucbarosa"                  : { walkFrames: 2 },
    "fofinhogamer11"             : { walkFrames: 3 },
    "dogcaramelodomadordedino"   : { walkFrames: 2 },
};

// Supondo que server.js está rodando no mesmo host
const ws = new WebSocket(`ws://${window.location.hostname}:3000`);

ws.onopen = () => {
    console.log("Conectado ao WebSocket do servidor!");
};

ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    const user = data.user;
    const message = data.message;

    // Se o usuário ainda não tiver Doll, cria
    if(!dolls[user]) {
        const config = dollConfig[user] || { walkFrames: 2 };
        dolls[user] = new Doll(user, config.walkFrames);
        // Opcional: posição inicial aleatória
        dolls[user].x = Math.floor(Math.random() * (canvas.width - 50));
        dolls[user].y = 1080 - 128;
    }

    // Dispara reação do bonequinho
    dolls[user].getMessage(message);
};

function gameLoop() {
    // Limpa o canvas a cada frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Atualiza e desenha todos os Dolls
    for(const user in dolls) {
        dolls[user].update();
        dolls[user].draw(ctx);
    }

    // Chama novamente
    requestAnimationFrame(gameLoop);
}

// Começa o loop
gameLoop();

