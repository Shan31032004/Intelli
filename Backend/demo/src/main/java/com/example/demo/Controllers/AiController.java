package com.example.demo.Controllers;

import com.example.demo.DTOs.*;
import com.example.demo.Entitys.InterviewSession;
import com.example.demo.Services.AiService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class AiController {



    private final AiService aiService;

    public AiController(AiService aiService) {
        this.aiService = aiService;
    }


    @PostMapping("/api/ai/question")
    public ResponseEntity<InterviewResponse> getQuestions(@RequestBody InterviewRequest request) {

        InterviewResponse result = aiService.generateInterviewQuestion(request.getTopic(),request.getDifficulty());

        return ResponseEntity.ok(result);
    }

    @PostMapping("/api/ai/evaluate")
    public ResponseEntity<EvaluateResponse> evaluateAnser(@RequestBody EvaluateRequest request){
        EvaluateResponse response = aiService.evlauteAnswer(request.getQuestion(),request.getAnswer());
        return ResponseEntity.ok(response);

    }

    @GetMapping("/api/interviews")
    public ResponseEntity<Page<InterviewSession>>getAllinterviewSession(@RequestParam(defaultValue = "0")int page , @RequestParam(defaultValue = "5")int size){
        Page<InterviewSession> session = aiService.getAllSession(page , size);
        return ResponseEntity.ok(session);
    }

    @PostMapping("/api/interviews/topic")
    public ResponseEntity<List<InterviewSession>> getInterviewByTopic(@RequestBody TopicRequest request){
        List<InterviewSession> sessions = aiService.getSessionBytopic(request.getTopic());

        return ResponseEntity.ok(sessions);
    }

    @PostMapping("/api/chat")
    public ResponseEntity<ChatResponse>getAnswer(@RequestBody ChatRequest request){
        ChatResponse response = aiService.generateAnswer(request.getQuestion());

        return ResponseEntity.ok(response);
    }

}