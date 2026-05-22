package com.example.demo.Reposiotyrs;

import com.example.demo.Entitys.InterviewSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InterviewSessionRepo extends JpaRepository<InterviewSession , Long> {
    List<InterviewSession> findByTopic(String topic);
}
