package com.avi.connect_roomies.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MessageResponse {

    private Long id;

    private Long roomId;      // Add this

    private Long senderId;

    private Long receiverId;  // Add this

    private String senderName;

    private String content;

    private LocalDateTime sentAt;
}