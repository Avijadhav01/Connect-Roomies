package com.avi.connect_roomies.controller;

import com.avi.connect_roomies.dto.MessageResponse;
import com.avi.connect_roomies.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
@CrossOrigin
public class MessageController {

    private final MessageService messageService;

    // =========================
    // LOAD CHAT HISTORY
    // =========================
    @GetMapping("/rooms/{roomId}/chat/{userId}")
    public ResponseEntity<List<MessageResponse>> getMessages(
            @PathVariable Long roomId,
            @PathVariable Long userId,
            Authentication authentication) {

        List<MessageResponse> messages = messageService.getMessages(
                roomId,
                userId,
                authentication
        );

        return ResponseEntity.ok(messages);
    }

    // =========================
    // MARK MESSAGES AS READ
    // =========================
    @PutMapping("/rooms/{roomId}/chat/{userId}")
    public ResponseEntity<String> markMessagesAsRead(
            @PathVariable Long roomId,
            @PathVariable Long userId,
            Authentication authentication) {

        messageService.markMessagesAsRead(
                roomId,
                userId,
                authentication
        );

        return ResponseEntity.ok("Messages marked as read.");
    }
}