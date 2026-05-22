package com.example.demo.Services;



import com.example.demo.DTOs.ResumeResponse;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;
import org.springframework.ai.reader.pdf.PagePdfDocumentReader;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.FileSystemResource;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;

@Service
public class ResumeService {

    private final String UPLOAD_DIR = "uploads/";
    private final ChatClient chatClient;

    public ResumeService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public String extractResumeText(MultipartFile file) {

        try{
            //convert multipart file to resource
            ByteArrayResource resource = new ByteArrayResource(file.getBytes());

            //read pdf
            PagePdfDocumentReader reader = new PagePdfDocumentReader(resource);
            List<Document> documents = reader.read();

            //Extract Text
            StringBuilder extractText = new StringBuilder();

            for(Document document:documents){
                extractText.append(document.getText()).append("\n");

            }

            return extractText.toString();
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    public ResumeResponse checkAts(String resumeText, String action) {

        String prompt = """
            You are an advanced ATS (Applicant Tracking System) Resume Analyzer.

            Analyze the following resume text carefully and calculate an ATS score out of 100.

            Instructions:
            - Return ONLY a number between 0 and 100.
            - Do not explain anything.
            - Do not return extra text.

            Resume Text:
            %s
            """.formatted(resumeText);

        String response = chatClient.prompt()
                .user(prompt)
                .call()
                .content();

        String cleanedResponse =
                response.replaceAll("[^0-9]", "");

        return new ResumeResponse(cleanedResponse);
    }
}
