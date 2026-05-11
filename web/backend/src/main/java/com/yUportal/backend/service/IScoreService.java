package com.yUportal.backend.service;

import com.yUportal.backend.Score;
import java.util.List;

public interface IScoreService {
    // Lưu điểm mới (nếu phá kỷ lục)
    String saveNewScore(Score score);
    
    // Lấy bảng xếp hạng
    List<Score> getLeaderboard();
}