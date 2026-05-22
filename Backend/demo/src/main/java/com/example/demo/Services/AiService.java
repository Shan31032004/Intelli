package com.example.demo.Services;

import com.example.demo.DTOs.*;
import com.example.demo.Entitys.InterviewSession;
import com.example.demo.Reposiotyrs.InterviewSessionRepo;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AiService {

    @Autowired
    private final InterviewSessionRepo interviewSessionRepo;

    private final ChatClient chatClient;

    public AiService(InterviewSessionRepo interviewSessionRepo, ChatClient.Builder builder) {
        this.interviewSessionRepo = interviewSessionRepo;
        this.chatClient = builder.build();
    }

    public InterviewResponse generateInterviewQuestion(String topic , String difficulty){
        String prompt  = "Ask one " + difficulty + " level "+ topic +" Interview Question";
        String question = chatClient.prompt().user(prompt).call().content();

        return new InterviewResponse(question , topic , difficulty);
    }

    public EvaluateResponse evlauteAnswer(String question , String answer){
        String prompt = """
            You are a technical interviewer.

            Question:
            %s

            Candidate Answer:
            %s

            Evaluate the candidate answer.

            Reply ONLY in this format:

            Score: <score>/10
            Feedback: <short feedback>
            Ideal Answer: <short ideal answer>
            """.formatted(question, answer);

        String response = chatClient.prompt()
                .user(prompt)
                .call()
                .content();
        InterviewSession session = new InterviewSession();
        session.setTopic("java");
        session.setQuestion(question);
        session.setAnswer(answer);
        session.setFeedback(response);
        session.setScore("Ai Generated");
        session.setCreatedAt(LocalDateTime.now());

        interviewSessionRepo.save(session);
        return new EvaluateResponse(response , "AI generated ","Ai Generated");
    }

    public Page<InterviewSession> getAllSession(int page , int size){
        Pageable pageable = PageRequest.of(page , size);
        return interviewSessionRepo.findAll(pageable);
    }

    public List<InterviewSession> getSessionBytopic(String  topic){
        return interviewSessionRepo.findByTopic(topic);
    }

    public ChatResponse generateAnswer(String question){
        String response = chatClient.prompt().user(question).call().content();
        return new ChatResponse(response);
    }





}
