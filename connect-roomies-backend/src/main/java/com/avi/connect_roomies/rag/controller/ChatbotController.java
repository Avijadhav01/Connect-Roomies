package com.avi.connect_roomies.rag.controller;

import com.avi.connect_roomies.rag.dto.ChatRequest;
import com.avi.connect_roomies.rag.dto.ChatResponse;
import com.avi.connect_roomies.rag.service.ChatbotService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/rag")
public class ChatbotController {

    private final ChatbotService chatbotService;

    public ChatbotController(
            ChatbotService chatbotService) {

        this.chatbotService = chatbotService;
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(
            @RequestBody ChatRequest request) {

        ChatResponse response =
                chatbotService.chat(
                        request.getQuery()
                );

        return ResponseEntity.ok(response);
    }
}