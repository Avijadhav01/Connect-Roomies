package com.avi.connect_roomies.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class AuthResponse {

    private String token;      // JWT (later)
    private UserResponse user; // logged-in user data
}