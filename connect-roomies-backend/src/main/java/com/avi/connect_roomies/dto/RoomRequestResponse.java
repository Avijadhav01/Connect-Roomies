package com.avi.connect_roomies.dto;

import com.avi.connect_roomies.model.RequestStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class RoomRequestResponse {

    private Long id;

    private Long userId;
    private String userName;

    private Long roomId;
    private String roomTitle;

    private Long ownerId;   // ADD THIS

    private RequestStatus status;
}