package com.avi.connect_roomies.config;

import com.avi.connect_roomies.service.OnlineUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

@Component
@RequiredArgsConstructor
public class WebSocketEventListener {

    private final OnlineUserService onlineUserService;
    private final SimpMessagingTemplate messagingTemplate;

    @EventListener
    public void handleConnect(SessionConnectEvent event) {

        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());

        Authentication auth = (Authentication) accessor.getUser();

        if (auth != null) {

            Long userId = Long.parseLong(auth.getName());

            onlineUserService.userConnected(userId);

//            System.out.println("User connected: " + userId);

            messagingTemplate.convertAndSend(
                    "/topic/status/" + userId,
                    true
            );
        }
    }

    @EventListener
    public void handleDisconnect(SessionDisconnectEvent event) {

        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());

        Authentication auth = (Authentication) accessor.getUser();

        if (auth != null) {

            Long userId = Long.parseLong(auth.getName());

            onlineUserService.userDisconnected(userId);

//            System.out.println("User disconnected: " + userId);

            messagingTemplate.convertAndSend(
                    "/topic/status/" + userId,
                    false
            );
        }
    }
}