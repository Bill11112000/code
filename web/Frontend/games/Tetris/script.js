class TetrisGame extends BaseGame {
    constructor() {
        super("Xếp Hình"); // Gọi lớp cha
        
        this.canvas = document.getElementById('game');
        this.context = this.canvas.getContext('2d');
        
        this.score = 0;
        this.grid = 32;
        this.tetrominoSequence = [];
        this.playfield = [];
        
        for (let row = -2; row < 20; row++) {
            this.playfield[row] = [];
            for (let col = 0; col < 10; col++) {
                this.playfield[row][col] = 0;
            }
        }
        
        this.tetrominos = {
            'I': [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
            'J': [[1,0,0],[1,1,1],[0,0,0]],
            'L': [[0,0,1],[1,1,1],[0,0,0]],
            'O': [[1,1],[1,1]],
            'S': [[0,1,1],[1,1,0],[0,0,0]],
            'Z': [[1,1,0],[0,1,1],[0,0,0]],
            'T': [[0,1,0],[1,1,1],[0,0,0]]
        };
        
        this.colors = {
            'I': 'cyan', 'O': 'yellow', 'T': 'purple', 'S': 'green', 'Z': 'red', 'J': 'blue', 'L': 'orange'
        };
        
        this.count = 0;
        this.tetromino = this.getNextTetromino();
        this.rAF = null;
        
        this.bindEvents();
        this.loop = this.loop.bind(this);
        this.rAF = requestAnimationFrame(this.loop);
    }
    
    getRandomInt(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    generateSequence() {
        const sequence = ['I', 'J', 'L', 'O', 'S', 'T', 'Z'];
        while (sequence.length) {
            const rand = this.getRandomInt(0, sequence.length - 1);
            const name = sequence.splice(rand, 1)[0];
            this.tetrominoSequence.push(name);
        }
    }
    
    getNextTetromino() {
        if (this.tetrominoSequence.length === 0) this.generateSequence();
        const name = this.tetrominoSequence.pop();
        const matrix = this.tetrominos[name];
        const col = this.playfield[0].length / 2 - Math.ceil(matrix[0].length / 2);
        const row = name === 'I' ? -1 : -2;
        return { name: name, matrix: matrix, row: row, col: col };
    }
    
    rotate(matrix) {
        const N = matrix.length - 1;
        return matrix.map((row, i) => row.map((val, j) => matrix[N - j][i]));
    }
    
    isValidMove(matrix, cellRow, cellCol) {
        for (let row = 0; row < matrix.length; row++) {
            for (let col = 0; col < matrix[row].length; col++) {
                if (matrix[row][col] && (
                    cellCol + col < 0 ||
                    cellCol + col >= this.playfield[0].length ||
                    cellRow + row >= this.playfield.length ||
                    this.playfield[cellRow + row][cellCol + col])
                ) {
                    return false;
                }
            }
        }
        return true;
    }
    
    placeTetromino() {
        for (let row = 0; row < this.tetromino.matrix.length; row++) {
            for (let col = 0; col < this.tetromino.matrix[row].length; col++) {
                if (this.tetromino.matrix[row][col]) {
                    if (this.tetromino.row + row < 0) {
                        return this.showGameOver();
                    }
                    this.playfield[this.tetromino.row + row][this.tetromino.col + col] = this.tetromino.name;
                }
            }
        }
        
        let linesCleared = 0;
        for (let row = this.playfield.length - 1; row >= 0; ) {
            if (this.playfield[row].every(cell => !!cell)) {
                linesCleared++;
                for (let r = row; r >= 0; r--) {
                    for (let c = 0; c < this.playfield[r].length; c++) {
                        this.playfield[r][c] = this.playfield[r-1][c];
                    }
                }
            } else {
                row--;
            }
        }
        
        if (linesCleared > 0) {
            this.score += (linesCleared * 10);
            document.getElementById('scoreDisplay').innerText = this.score;
        }
        
        this.tetromino = this.getNextTetromino();
    }
    
    showGameOver() {
        cancelAnimationFrame(this.rAF);
        // Gọi lớp cha
        this.notifyGameOver(this.score, false, "GAME OVER!");
    }
    
    loop() {
        if (this.isGameOver) return;
        this.rAF = requestAnimationFrame(this.loop);
        this.context.clearRect(0,0,this.canvas.width,this.canvas.height);
        
        for (let row = 0; row < 20; row++) {
            for (let col = 0; col < 10; col++) {
                if (this.playfield[row][col]) {
                    const name = this.playfield[row][col];
                    this.context.fillStyle = this.colors[name];
                    this.context.fillRect(col * this.grid, row * this.grid, this.grid-1, this.grid-1);
                }
            }
        }
        
        if (this.tetromino) {
            if (++this.count > 35) {
                this.tetromino.row++;
                this.count = 0;
                if (!this.isValidMove(this.tetromino.matrix, this.tetromino.row, this.tetromino.col)) {
                    this.tetromino.row--;
                    this.placeTetromino();
                }
            }
            this.context.fillStyle = this.colors[this.tetromino.name];
            for (let row = 0; row < this.tetromino.matrix.length; row++) {
                for (let col = 0; col < this.tetromino.matrix[row].length; col++) {
                    if (this.tetromino.matrix[row][col]) {
                        this.context.fillRect((this.tetromino.col + col) * this.grid, (this.tetromino.row + row) * this.grid, this.grid-1, this.grid-1);
                    }
                }
            }
        }
    }
    
    bindEvents() {
        document.addEventListener('keydown', (e) => {
            if (this.isGameOver) {
                if (e.which === 13) window.location.reload(); // Chơi lại bằng Enter
                return;
            }
            if (e.which === 37 || e.which === 39) {
                const col = e.which === 37 ? this.tetromino.col - 1 : this.tetromino.col + 1;
                if (this.isValidMove(this.tetromino.matrix, this.tetromino.row, col)) this.tetromino.col = col;
            }
            if (e.which === 38) {
                const matrix = this.rotate(this.tetromino.matrix);
                if (this.isValidMove(matrix, this.tetromino.row, this.tetromino.col)) this.tetromino.matrix = matrix;
            }
            if (e.which === 40) {
                const row = this.tetromino.row + 1;
                if (!this.isValidMove(this.tetromino.matrix, row, this.tetromino.col)) {
                    this.tetromino.row = row - 1;
                    this.placeTetromino();
                    return;
                }
                this.tetromino.row = row;
            }
        });
    }
}

new TetrisGame();