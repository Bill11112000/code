// --- OBSERVER PATTERN: Tách biệt logic giao diện và API ---

// 1. Observer chịu trách nhiệm hiển thị Modal (Giao diện)
class UIObserver {
    update(gameContext) {
        const modal = document.getElementById('gameOverModal');
        const finalScoreEl = document.getElementById('finalScore');
        const modalTitle = document.getElementById('modalTitle');
        
        if(modal) modal.classList.remove('hidden');
        if(finalScoreEl) finalScoreEl.innerText = gameContext.points;
        if(modalTitle) {
            modalTitle.innerText = gameContext.title;
            modalTitle.style.color = gameContext.isWin ? "#2ecc71" : "#e74c3c";
        }
    }
}

// 2. Observer chịu trách nhiệm gửi điểm xuống Server (Backend)
class APIObserver {
    update(gameContext) {
        const serverMsgEl = document.getElementById('serverMessage');
        if(serverMsgEl) serverMsgEl.innerText = "Đang xử lý kết quả...";

        fetch("http://localhost:8080/api/game/submit-score", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                playerName: gameContext.playerName,
                gameName: gameContext.gameName,
                timeInSeconds: gameContext.timeInSeconds,
                points: gameContext.points
            })
        })
        .then(res => res.text())
        .then(data => { if(serverMsgEl) serverMsgEl.innerText = data; })
        .catch(err => { if(serverMsgEl) serverMsgEl.innerText = "Lỗi kết nối máy chủ!"; });
    }
}

// --- INHERITANCE: Lớp Cha cho tất cả các game ---
class BaseGame {
    constructor(gameName) {
        this.gameName = gameName;
        this.playerName = localStorage.getItem('yU_playerName') || "Khách";
        this.startTime = Date.now();
        this.isGameOver = false;
        
        // Đăng ký các Observers
        this.observers = [new UIObserver(), new APIObserver()];
        
        // Hiển thị tên người chơi
        const playerDisplay = document.getElementById('playerNameDisplay');
        if (playerDisplay) playerDisplay.innerText = this.playerName;
    }

    // Hàm thông báo cho các Observers khi Game kết thúc
    notifyGameOver(points, isWin, title) {
        this.isGameOver = true;
        const gameContext = {
            gameName: this.gameName,
            playerName: this.playerName,
            timeInSeconds: Math.floor((Date.now() - this.startTime) / 1000),
            points: points,
            isWin: isWin,
            title: title
        };

        // Kích hoạt tất cả Observer
        this.observers.forEach(obs => obs.update(gameContext));
    }
}