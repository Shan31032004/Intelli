package com.example.demo.DTOs;

public class ResumeRequest {

    private String action;
    private String resumeText;

    public ResumeRequest(String action, String resumeText) {
        this.action = action;
        this.resumeText = resumeText;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getResumeText() {
        return resumeText;
    }

    public void setResumeText(String resumeText) {
        this.resumeText = resumeText;
    }
}
