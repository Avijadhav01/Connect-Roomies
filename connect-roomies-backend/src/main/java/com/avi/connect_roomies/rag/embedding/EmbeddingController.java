package com.avi.connect_roomies.rag.controller;

import com.avi.connect_roomies.rag.embedding.DocumentEmbeddingService;
import com.avi.connect_roomies.rag.service.KnowledgeIngestionService;
import org.springframework.ai.document.Document;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/embedding")
public class EmbeddingController {

    private final KnowledgeIngestionService knowledgeIngestionService;
    private final DocumentEmbeddingService documentEmbeddingService;

    public EmbeddingController(
            KnowledgeIngestionService knowledgeIngestionService,
            DocumentEmbeddingService documentEmbeddingService) {

        this.knowledgeIngestionService =
                knowledgeIngestionService;

        this.documentEmbeddingService =
                documentEmbeddingService;
    }

    @PostMapping(
            value = "/test",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<Map<String, Object>> testEmbedding(
            @RequestParam("file") MultipartFile file)
            throws Exception {

        // Process PDF:
        // PDF → Clean → Chunk → Embed

        List<Document> documents =
                knowledgeIngestionService.ingestPdf(file);

        List<Map<String, Object>> results =
                new ArrayList<>();

        for (Document document : documents) {

            Map<String, Object> result =
                    new HashMap<>();

            result.put(
                    "id",
                    document.getId()
            );

            result.put(
                    "content",
                    document.getText()
            );

            result.put(
                    "metadata",
                    document.getMetadata()
            );

            results.add(result);
        }

        Map<String, Object> response =
                new HashMap<>();

        response.put(
                "fileName",
                file.getOriginalFilename()
        );

        response.put(
                "totalChunks",
                documents.size()
        );

        response.put(
                "embeddingDimension",
                documentEmbeddingService
                        .getEmbeddingDimension()
        );

        response.put(
                "documents",
                results
        );

        response.put(
                "message",
                "PDF processed, chunked and embedded successfully"
        );

        return ResponseEntity.ok(response);
    }

}
