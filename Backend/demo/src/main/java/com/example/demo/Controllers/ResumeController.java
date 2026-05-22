package com.example.demo.Controllers;
import com.example.demo.DTOs.ResumeRequest;
import com.example.demo.DTOs.ResumeResponse;
import com.example.demo.Services.ResumeService;
import lombok.RequiredArgsConstructor;

import org.springframework.ai.document.Document;
import org.springframework.ai.reader.pdf.PagePdfDocumentReader;
import org.springframework.ai.reader.pdf.config.PdfDocumentReaderConfig;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeController {
    @Autowired
    private  ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }


    @PostMapping("/send")
    public ResponseEntity<String> Upload(@RequestParam("file") MultipartFile file){

        try{
            InputStreamResource resource = new InputStreamResource(file.getInputStream());

            PagePdfDocumentReader reader = new PagePdfDocumentReader(resource);

            List<Document> documents = reader.get();

            StringBuilder extractedText = new StringBuilder();

            for(Document doc : documents){
                extractedText.append(doc.getText());
                extractedText.append("/n");
            }
            return ResponseEntity.ok(extractedText.toString());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Bad Request");
        }
    }

    @PostMapping("/ats")
    public ResponseEntity<ResumeResponse> checkAts(
            @RequestBody ResumeRequest request
    ) {

        ResumeResponse response =
                resumeService.checkAts(
                        request.getResumeText(),
                        request.getAction()
                );

        return ResponseEntity.ok(response);
    }
}
