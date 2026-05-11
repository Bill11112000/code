package com.yUportal.backend;

import com.yUportal.backend.service.IScoreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/game")
@CrossOrigin(origins = "*")
public class GameController {

    // Dependency Injection: Controller gọi Interface
    @Autowired
    private IScoreService scoreService;

    @PostMapping("/submit-score")
    public String receiveScore(@RequestBody Score newScore) {
        // Giao việc lưu điểm cho Service
        return scoreService.saveNewScore(newScore);
    }

    @GetMapping("/top-scores")
    public List<Score> getTopScores() {
        // Giao việc lấy bảng xếp hạng cho Service
        return scoreService.getLeaderboard();
    }
}