// Doll Class Script
// by 12Guilhrm12

// Load Image
// Fallback
function loadImage(src, fallback) {
    const img = new Image();
    img.src = src;
    img.onerror = () => {
        console.warn("Imagem não encontrada:", src, "Usando fallback.");
        img.src = fallback;
    };
    return img;
}

/// Doll \\\
class Doll {
    constructor(nickname, frames = 2) {
        this.name      = nickname;

        this.wframes   = frames;

        this.x         = 0;
        this.y         = 0;

        this.dirX      = 0;
        this.walkTimer = 30;

        this.sprites   = {
            idle: loadImage(`assets/${this.name}/idle.png`,  "assets/default/idle.png"),
            walk: []
        }

        for (let i = 1; i <= this.wframes; i++) {
            this.sprites.walk.push(
                loadImage(
                    `assets/${this.name}/walk${i}.png`,
                    `assets/default/walk${i}.png`
                )
            );
        }

        this.frameIndex = 0;
        this.frameTimer = 0;

        this.state     = "IDLE";
        this.isTalking = false;
    }

    getMessage(msg) {
        console.log("Message from " + String(this.name))
        this.isTalking = true;
        return msg;
    }

    update() {
        if(!this.stateTimer) {
            this.stateTimer = this.state === "IDLE"
                ? Math.floor(Math.random() * 60) + 30  // menos tempo parado
                : Math.floor(Math.random() * 80) + 40; // tempo andando
            if(this.state === "WALK") this.dirX = Math.random() < 0.5 ? -1 : 1;
        }

        if(this.state === "IDLE") {
            if(--this.stateTimer <= 0) this.state = "WALK";
        } else { // WALK
            this.x += this.dirX * 3; // mais rápido
            const w = this.sprites.idle.width || 100;
            if(this.x < 0) this.x = 0, this.dirX = 1;
            if(this.x > 1920 - w) this.x = 1920 - w, this.dirX = -1;
            if(--this.stateTimer <= 0) this.state = "IDLE";
        }
    }

    draw(ctx) {
        let spriteToDraw = this.state == "IDLE" ? this.sprites.idle : this.sprites.walk[this.frameIndex];

        if (!spriteToDraw.complete || spriteToDraw.naturalWidth === 0) return;

        // Walk Animation
        if (this.state == "WALK") {
            this.frameTimer -= 1;
            if (this.frameTimer <= 0) {
                this.frameTimer = 10; 
                this.frameIndex = (this.frameIndex + 1) % this.sprites.walk.length;
            }
        }

        // Flip
        ctx.save(); // salva estado do canvas

        // Se estiver indo para esquerda, inverte o desenho
        if(this.dirX < 0) {
            ctx.translate(this.x + spriteToDraw.width, this.y);
            ctx.scale(-1, 1); // flip horizontal
            ctx.drawImage(spriteToDraw, 0, 0, spriteToDraw.width, spriteToDraw.height);
        } else {
            ctx.drawImage(spriteToDraw, this.x, this.y, spriteToDraw.width, spriteToDraw.height);
        }

        ctx.restore(); // restaura canvas

        //Name
        ctx.fillStyle = "white";
        ctx.font = "20px Nickname";
        ctx.textAlign = "center";
        ctx.fillText(this.name, this.x + spriteToDraw.width/2, this.y - 2); 
    }

}