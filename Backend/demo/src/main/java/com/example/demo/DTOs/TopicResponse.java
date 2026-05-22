package com.example.demo.DTOs;

public class TopicResponse {

    private String topic;

    public TopicResponse(String topic) {
        this.topic = topic;
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }
}
