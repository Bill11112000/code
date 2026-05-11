package com.yUportal.backend;

public class Score {
    private String playerName;
    private String gameName;
    private int timeInSeconds;
    private int points;

    public Score() {}

    public String getPlayerName() { return playerName; }
    public void setPlayerName(String playerName) { this.playerName = playerName; }

    public String getGameName() { return gameName; }
    public void setGameName(String gameName) { this.gameName = gameName; }

    public int getTimeInSeconds() { return timeInSeconds; }
    public void setTimeInSeconds(int timeInSeconds) { this.timeInSeconds = timeInSeconds; }

    public int getPoints() { return points; }
    public void setPoints(int points) { this.points = points; }
}