package com.avi.connect_roomies.rag.controller;

import com.avi.connect_roomies.rag.service.KnowledgeIngestionService;

import org.springframework.ai.document.Document;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/knowledge")
public class KnowledgeIngestionController {

    private final KnowledgeIngestionService knowledgeIngestionService;

    public KnowledgeIngestionController(
            KnowledgeIngestionService knowledgeIngestionService) {

        this.knowledgeIngestionService = knowledgeIngestionService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadKnowledgePdf(
            @RequestParam("file") MultipartFile file)
            throws IOException {

        if (file == null || file.isEmpty()) {
            return ResponseEntity
                    .badRequest()
                    .body("Please upload a PDF file.");
        }

        String contentType = file.getContentType();

        if (contentType == null || !contentType.equalsIgnoreCase("application/pdf")) {
            return ResponseEntity
                    .badRequest()
                    .body("Only PDF files are supported.");
        }

        List<Document> chunks = knowledgeIngestionService.ingestPdf(file);

        return ResponseEntity.ok(
                new IngestionResponse(
                        file.getOriginalFilename(),
                        chunks.size(),
                        "PDF processed and stored in Qdrant successfully"
                )
        );
    }

    public record IngestionResponse(
            String fileName,
            int totalChunks,
            String message
    ) {
    }
}