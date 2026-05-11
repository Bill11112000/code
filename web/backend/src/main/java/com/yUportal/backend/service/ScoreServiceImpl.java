package com.yUportal.backend.service;

import com.yUportal.backend.Score;
import org.springframework.stereotype.Service;
import java.util.*;

@Service // Design Pattern: Singleton (Chỉ tạo 1 instance duy nhất)
public class ScoreServiceImpl implements IScoreService {

    // Nơi lưu trữ dữ liệu (Database tạm thời trên RAM)
    private Map<String, Score> bestScores = new HashMap<>();

    @Override
    public String saveNewScore(Score newScore) {
        String key = newScore.getGameName();

        if (bestScores.containsKey(key)) {
            Score oldScore = bestScores.get(key);
            // Logic so sánh kỷ lục
            boolean isBetter = newScore.getPoints() > oldScore.getPoints() || 
                              (newScore.getPoints() == oldScore.getPoints() && newScore.getTimeInSeconds() < oldScore.getTimeInSeconds());
            
            if (isBetter) {
                bestScores.put(key, newScore); 
                return "Tuyệt vời! Bạn vừa phá kỷ lục toàn Server!";
            }
            return "Thành tích này chưa vượt qua kỷ lục hiện tại!";
        } 
        
        bestScores.put(key, newScore);
        return "Đã lưu kỷ lục đầu tiên cho máy chủ!";
    }

    @Override
    public List<Score> getLeaderboard() {
        List<Score> leaderboard = new ArrayList<>(bestScores.values());
        // Logic sắp xếp bảng xếp hạng (Điểm cao xếp trước, thời gian ngắn xếp trước)
        leaderboard.sort((s1, s2) -> {
            if (s1.getPoints() != s2.getPoints()) {
                return Integer.compare(s2.getPoints(), s1.getPoints()); 
            }
            return Integer.compare(s1.getTimeInSeconds(), s2.getTimeInSeconds());
        });
        return leaderboard;
    }
}