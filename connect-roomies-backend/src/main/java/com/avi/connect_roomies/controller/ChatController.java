package com.avi.connect_roomies.controller;

import com.avi.connect_roomies.dto.MessageRequest;
import com.avi.connect_roomies.dto.MessageResponse;
import com.avi.connect_roomies.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Controller;

import java.security.Principal;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final MessageService messageService;
    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/chat.send")
    public void sendMessage(
            MessageRequest request,
            Principal principal) {

        Long userId = Long.parseLong(principal.getName());

//        System.out.println("Authenticated user: " + userId);
//        System.out.println("Received message: " + request.getContent());

        MessageResponse response = messageService.sendMessage(
                request.getRoomId(),
                request.getReceiverId(),
                request,
                userId
        );

        String conversationKey = buildConversationKey(
                request.getRoomId(),
                response.getSenderId(),
                response.getReceiverId()
        );

        messagingTemplate.convertAndSend(
                "/topic/chat/" + conversationKey,
                response
        );
    }

    private String buildConversationKey(Long roomId, Long user1, Long user2) {

        Long first = Math.min(user1, user2);
        Long second = Math.max(user1, user2);

        return roomId + "_" + first + "_" + second;
    }
}