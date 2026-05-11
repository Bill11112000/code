class MinesweeperGame extends BaseGame {
    constructor() {
        super("Dò Mìn"); // Gọi lớp cha
        
        this.canvas = document.getElementById('game');
        this.context = this.canvas.getContext('2d');
        
        this.score = 0;
        this.rows = 10;
        this.cols = 10;
        this.cellSize = 40;
        this.minesCount = 15;
        this.board = [];
        this.revealedCount = 0;
        
        this.canvas.width = this.cols * this.cellSize;
        this.canvas.height = this.rows * this.cellSize;
        
        this.initBoard();
        this.bindEvents();
        this.draw();
    }

    initBoard() {
        for (let r = 0; r < this.rows; r++) {
            this.board[r] = [];
            for (let c = 0; c < this.cols; c++) {
                this.board[r][c] = { isMine: false, isRevealed: false, isFlagged: false, neighborMines: 0 };
            }
        }

        let minesPlaced = 0;
        while (minesPlaced < this.minesCount) {
            let r = Math.floor(Math.random() * this.rows);
            let c = Math.floor(Math.random() * this.cols);
            if (!this.board[r][c].isMine) {
                this.board[r][c].isMine = true;
                minesPlaced++;
            }
        }

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (!this.board[r][c].isMine) {
                    let count = 0;
                    for (let dr = -1; dr <= 1; dr++) {
                        for (let dc = -1; dc <= 1; dc++) {
                            let nr = r + dr, nc = c + dc;
                            if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols && this.board[nr][nc].isMine) {
                                count++;
                            }
                        }
                    }
                    this.board[r][c].neighborMines = count;
                }
            }
        }
    }

    revealCell(r, c) {
        if (r < 0 || r >= this.rows || c < 0 || c >= this.cols || this.board[r][c].isRevealed || this.board[r][c].isFlagged) return;

        this.board[r][c].isRevealed = true;
        this.revealedCount++;
        this.score += 5;
        document.getElementById('scoreDisplay').innerText = this.score;

        if (this.board[r][c].isMine) {
            this.handleGameOver(false);
            return;
        }

        if (this.board[r][c].neighborMines === 0) {
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    this.revealCell(r + dr, c + dc);
                }
            }
        }

        if (this.revealedCount === (this.rows * this.cols) - this.minesCount) {
            this.score += 500;
            this.handleGameOver(true);
        }
    }

    bindEvents() {
        this.canvas.addEventListener('click', (e) => {
            if (this.isGameOver) {
                window.location.reload();
                return;
            }
            const rect = this.canvas.getBoundingClientRect();
            const c = Math.floor((e.clientX - rect.left) / this.cellSize);
            const r = Math.floor((e.clientY - rect.top) / this.cellSize);
            this.revealCell(r, c);
            this.draw();
        });

        this.canvas.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            if (this.isGameOver) return;
            const rect = this.canvas.getBoundingClientRect();
            const c = Math.floor((e.clientX - rect.left) / this.cellSize);
            const r = Math.floor((e.clientY - rect.top) / this.cellSize);
            
            if (!this.board[r][c].isRevealed) {
                this.board[r][c].isFlagged = !this.board[r][c].isFlagged;
                this.draw();
            }
        });
    }

    draw() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.context.font = '20px Arial';
        this.context.textAlign = 'center';
        this.context.textBaseline = 'middle';

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                let x = c * this.cellSize;
                let y = r * this.cellSize;
                let cell = this.board[r][c];

                if (cell.isRevealed) {
                    if (cell.isMine) {
                        this.context.fillStyle = '#ff4d4d';
                        this.context.fillRect(x, y, this.cellSize, this.cellSize);
                        this.context.fillStyle = 'black';
                        this.context.fillText('💣', x + this.cellSize / 2, y + this.cellSize / 2);
                    } else {
                        this.context.fillStyle = '#ddd';
                        this.context.fillRect(x, y, this.cellSize, this.cellSize);
                        if (cell.neighborMines > 0) {
                            const colors = ['', 'blue', 'green', 'red', 'purple', 'maroon', 'turquoise', 'black', 'gray'];
                            this.context.fillStyle = colors[cell.neighborMines];
                            this.context.fillText(cell.neighborMines, x + this.cellSize / 2, y + this.cellSize / 2);
                        }
                    }
                } else {
                    this.context.fillStyle = '#999';
                    this.context.fillRect(x, y, this.cellSize, this.cellSize);
                    this.context.fillStyle = '#fff';
                    this.context.fillRect(x, y, this.cellSize, 3);
                    this.context.fillRect(x, y, 3, this.cellSize);
                    
                    if (cell.isFlagged) {
                        this.context.fillText('🚩', x + this.cellSize / 2, y + this.cellSize / 2);
                    }
                }
                
                this.context.strokeStyle = '#555';
                this.context.strokeRect(x, y, this.cellSize, this.cellSize);
            }
        }
    }

    handleGameOver(isWin) {
        // Hiện toàn bộ mìn
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (this.board[r][c].isMine) this.board[r][c].isRevealed = true;
            }
        }
        this.draw();

        let title = isWin ? "THẮNG RỒI!" : "BÙM! ĐẠP MÌN!";
        
        // Gọi lớp cha
        this.notifyGameOver(this.score, isWin, title);
    }
}

new MinesweeperGame();