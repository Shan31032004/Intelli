package com.example.demo.Entitys;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
public class InterviewSession {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;

    private String topic ;

    @Column(length = 2000)
    private String question;

    @Column(length = 5000)
    private String answer;

    @Column(length = 5000)
    private String feedback;

    private String score;

    private LocalDateTime createdAt;

    public InterviewSession(){}

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getScore() {
        return score;
    }

    public void setScore(String score) {
        this.score = score;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }
}
