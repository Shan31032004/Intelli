package com.example.demo.DTOs;

public class EvaluateResponse {

    private String feedback;
    private String score;
    private String idalanswer;

    public EvaluateResponse(String feedback, String idalanswer, String score) {
        this.feedback = feedback;
        this.idalanswer = idalanswer;
        this.score = score;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }

    public String getScore() {
        return score;
    }

    public void setScore(String score) {
        this.score = score;
    }

    public String getIdalanswer() {
        return idalanswer;
    }

    public void setIdalanswer(String idalanswer) {
        this.idalanswer = idalanswer;
    }
}
