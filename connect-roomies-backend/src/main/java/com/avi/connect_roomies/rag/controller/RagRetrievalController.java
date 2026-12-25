package com.avi.connect_roomies.rag.controller;

import com.avi.connect_roomies.rag.dto.RetrievalRequest;
import com.avi.connect_roomies.rag.service.RetrievalService;

import org.springframework.ai.document.Document;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rag")
public class RagRetrievalController {

    private final RetrievalService ragRetrievalService;

    public RagRetrievalController(
            RetrievalService ragRetrievalService) {

        this.ragRetrievalService =
                ragRetrievalService;
    }

    @PostMapping("/retrieve")
    public ResponseEntity<?> retrieve(
            @RequestBody RetrievalRequest request) {

        if (request.getQuery() == null ||
                request.getQuery().trim().isEmpty()) {

            return ResponseEntity.badRequest()
                    .body("Query cannot be empty.");
        }

        int topK = request.getTopK();

        if (topK <= 0) {
            topK = 3;
        }

        List<Document> documents =
                ragRetrievalService.retrieve(
                        request.getQuery(),
                        topK
                );

        List<Map<String, Object>> results =
                documents.stream()
                        .map(document -> {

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

                            return result;
                        })
                        .toList();

        Map<String, Object> response =
                new HashMap<>();

        response.put(
                "query",
                request.getQuery()
        );

        response.put(
                "topK",
                topK
        );

        response.put(
                "results",
                results
        );

        response.put(
                "totalResults",
                results.size()
        );

        return ResponseEntity.ok(response);
    }
}