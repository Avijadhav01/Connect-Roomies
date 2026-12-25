package com.avi.connect_roomies.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LoginRequest {
    private String email;
    private String password;

}

//✅ Why DTO is used :

//👉 DTO = Data Transfer Object
//
//It is used to:
//
//Send only required data between client and backend
//Keep API clean and secure
//Avoid exposing database structure