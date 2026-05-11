class PongGame extends BaseGame {
    constructor() {
        super("Bóng Bàn"); // Gọi lớp cha
        
        this.canvas = document.getElementById('game');
        this.context = this.canvas.getContext('2d');
        
        this.playerScore = 0;
        this.aiScore = 0;
        this.WIN_SCORE = 5;
        
        this.grid = 15;
        this.paddleHeight = this.grid * 5;
        this.maxPaddleY = this.canvas.height - this.grid - this.paddleHeight;
        this.paddleSpeed = 6;
        this.ballSpeed = 5;
        
        this.leftPaddle = { x: this.grid * 2, y: this.canvas.height / 2 - this.paddleHeight / 2, width: this.grid, height: this.paddleHeight, dy: 0 };
        this.rightPaddle = { x: this.canvas.width - this.grid * 3, y: this.canvas.height / 2 - this.paddleHeight / 2, width: this.grid, height: this.paddleHeight, dy: 0 };
        this.ball = { x: this.canvas.width / 2, y: this.canvas.height / 2, width: this.grid, height: this.grid, resetting: false, dx: this.ballSpeed, dy: -this.ballSpeed };
        
        this.bindEvents();
        this.loop = this.loop.bind(this);
        requestAnimationFrame(this.loop);
    }

    collides(obj1, obj2) {
        return obj1.x < obj2.x + obj2.width && obj1.x + obj1.width > obj2.x && obj1.y < obj2.y + obj2.height && obj1.y + obj1.height > obj2.y;
    }

    bindEvents() {
        document.addEventListener('keydown', e => {
            if (this.isGameOver) {
                if (e.which === 13) window.location.reload();
                return;
            }
            if (e.which === 38 || e.which === 87) this.leftPaddle.dy = -this.paddleSpeed;
            else if (e.which === 40 || e.which === 83) this.leftPaddle.dy = this.paddleSpeed;
        });
        document.addEventListener('keyup', e => {
            if (e.which === 38 || e.which === 87 || e.which === 40 || e.which === 83) this.leftPaddle.dy = 0;
        });
    }

    update() {
        let rightPaddleCenter = this.rightPaddle.y + this.rightPaddle.height / 2;
        if (this.ball.y < rightPaddleCenter - 10) this.rightPaddle.dy = -(this.paddleSpeed - 1.2);
        else if (this.ball.y > rightPaddleCenter + 10) this.rightPaddle.dy = this.paddleSpeed - 1.2;
        else this.rightPaddle.dy = 0;

        this.leftPaddle.y += this.leftPaddle.dy;
        this.rightPaddle.y += this.rightPaddle.dy;
        this.leftPaddle.y = Math.max(this.grid, Math.min(this.leftPaddle.y, this.maxPaddleY));
        this.rightPaddle.y = Math.max(this.grid, Math.min(this.rightPaddle.y, this.maxPaddleY));

        this.ball.x += this.ball.dx;
        this.ball.y += this.ball.dy;

        if (this.ball.y < this.grid || this.ball.y + this.grid > this.canvas.height - this.grid) {
            this.ball.dy *= -1;
        }

        if ((this.ball.x < 0 || this.ball.x > this.canvas.width) && !this.ball.resetting) {
            this.ball.resetting = true;
            if (this.ball.x < 0) {
                this.aiScore++;
                document.getElementById('aiScore').innerText = this.aiScore;
            } else {
                this.playerScore++;
                document.getElementById('playerScore').innerText = this.playerScore;
            }

            if (this.playerScore >= this.WIN_SCORE || this.aiScore >= this.WIN_SCORE) {
                this.handleGameOver(this.playerScore >= this.WIN_SCORE);
                return;
            }

            setTimeout(() => {
                this.ball.resetting = false;
                this.ball.x = this.canvas.width / 2;
                this.ball.y = this.canvas.height / 2;
                this.ball.dx *= -1;
            }, 400);
        }

        if (this.collides(this.ball, this.leftPaddle)) { 
            this.ball.dx *= -1; 
            this.ball.x = this.leftPaddle.x + this.leftPaddle.width; 
        } else if (this.collides(this.ball, this.rightPaddle)) { 
            this.ball.dx *= -1; 
            this.ball.x = this.rightPaddle.x - this.ball.width; 
        }
    }

    draw() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.context.fillStyle = 'white';
        this.context.fillRect(this.leftPaddle.x, this.leftPaddle.y, this.leftPaddle.width, this.leftPaddle.height);
        this.context.fillRect(this.rightPaddle.x, this.rightPaddle.y, this.rightPaddle.width, this.rightPaddle.height);
        this.context.fillRect(this.ball.x, this.ball.y, this.ball.width, this.ball.height);
        this.context.fillStyle = 'lightgrey';
        this.context.fillRect(0, 0, this.canvas.width, this.grid);
        this.context.fillRect(0, this.canvas.height - this.grid, this.canvas.width, this.canvas.height);
        for (let i = this.grid; i < this.canvas.height - this.grid; i += this.grid * 2) {
            this.context.fillRect(this.canvas.width / 2 - this.grid / 2, i, this.grid, this.grid);
        }
    }

    loop() {
        if (this.isGameOver) return;
        requestAnimationFrame(this.loop);
        this.update();
        this.draw();
    }

    handleGameOver(isPlayerWin) {
        let title = isPlayerWin ? "YOU WIN!" : "YOU LOSE!";
        // Gọi lớp cha
        this.notifyGameOver(this.playerScore, isPlayerWin, title);
    }
}

new PongGame();