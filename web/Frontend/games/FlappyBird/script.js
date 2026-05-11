class FlappyBirdGame extends BaseGame {
    constructor() {
        super("Flappy Bird"); // Gọi lớp cha
        
        this.canvas = document.getElementById('game');
        this.context = this.canvas.getContext('2d');
        
        this.score = 0;
        this.fpsInterval = 1000 / 60;
        this.then = Date.now();
        this.birdX = 100;
        this.birdY = 250;
        this.velocity = 0;
        this.gravity = 1;
        
        this.pipeWidth = 60;
        this.gap = 150;
        this.pipes = [];
        
        this.createPipe();
        this.bindEvents();
        
        this.loop = this.loop.bind(this);
        requestAnimationFrame(this.loop);
    }

    createPipe() {
        this.pipes.push({
            x: 400,
            top: Math.floor(Math.random() * 300) + 50
        });
    }

    bindEvents() {
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                if (this.isGameOver) {
                    window.location.reload(); // Chơi lại
                } else {
                    this.velocity = -10; // Nhảy
                }
            }
        });
    }

    update() {
        this.velocity += this.gravity;
        this.birdY += this.velocity;

        for (let i = 0; i < this.pipes.length; i++) {
            this.pipes[i].x -= 3;
        }

        if (this.pipes.length > 0 && this.pipes[this.pipes.length - 1].x < 200) {
            this.createPipe();
        }

        if (this.pipes.length > 0 && this.pipes[0].x + this.pipeWidth < 0) {
            this.pipes.shift();
        }

        let hit = false;
        for (let i = 0; i < this.pipes.length; i++) {
            let p = this.pipes[i];
            if (this.birdX + 30 > p.x && this.birdX < p.x + this.pipeWidth) {
                if (this.birdY < p.top || this.birdY + 30 > p.top + this.gap) {
                    hit = true;
                }
            }
            if (p.x + this.pipeWidth === this.birdX) {
                this.score++;
                document.getElementById('scoreDisplay').innerText = this.score;
            }
        }

        if (this.birdY > 600 || this.birdY < 0) {
            hit = true;
        }

        if (hit) {
            this.handleGameOver();
        }
    }

    draw() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.context.fillStyle = '#2ecc71'; 
        for (let i = 0; i < this.pipes.length; i++) {
            let p = this.pipes[i];
            this.context.fillRect(p.x, 0, this.pipeWidth, p.top);
            this.context.strokeRect(p.x, 0, this.pipeWidth, p.top);
            this.context.fillRect(p.x, p.top + this.gap, this.pipeWidth, 600);
            this.context.strokeRect(p.x, p.top + this.gap, this.pipeWidth, 600);
        }

        this.context.fillStyle = '#795548';
        this.context.fillRect(0, this.canvas.height - 40, this.canvas.width, 40);
        this.context.fillStyle = '#4CAF50';
        this.context.fillRect(0, this.canvas.height - 50, this.canvas.width, 10);

        this.context.fillStyle = '#f1c40f';
        this.context.beginPath();
        this.context.arc(this.birdX + 15, this.birdY + 15, 15, 0, Math.PI * 2);
        this.context.fill();
        this.context.stroke();
        
        this.context.fillStyle = 'black';
        this.context.beginPath();
        this.context.arc(this.birdX + 22, this.birdY + 10, 3, 0, Math.PI * 2);
        this.context.fill();
    }

    loop() {
        if (this.isGameOver) return;
        requestAnimationFrame(this.loop);
        let now = Date.now();
    let elapsed = now - this.then;

    if (elapsed > this.fpsInterval) {
        this.then = now - (elapsed % this.fpsInterval);
        this.update();
        this.draw();
    }
}

    handleGameOver() {
        // Observer Pattern: Hét lên báo hiệu game kết thúc, Lớp Cha sẽ tự lo UI và API
        this.notifyGameOver(this.score, false, "GAME OVER!");
    }
}

new FlappyBirdGame();