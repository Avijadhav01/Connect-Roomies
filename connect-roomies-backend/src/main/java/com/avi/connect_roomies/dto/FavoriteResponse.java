package com.avi.connect_roomies.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class FavoriteResponse {

    private Long roomId;
    private String title;
    private int rent;
    private String location;
    private LocalDateTime createdAt;
    private String imageUrl;
}