package com.avi.connect_roomies.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class RoomRequestNotification {

    private String type; // REQUEST_SENT, REQUEST_ACCEPTED, REQUEST_REJECTED
    private Long roomId;
    private Long senderId;
    private String senderName;
    private String message;
}
