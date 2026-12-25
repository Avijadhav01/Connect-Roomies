package com.avi.connect_roomies.controller;

import com.avi.connect_roomies.dto.AuthResponse;
import com.avi.connect_roomies.dto.LoginRequest;
import com.avi.connect_roomies.dto.UserRequest;
import com.avi.connect_roomies.dto.UserResponse;
import com.avi.connect_roomies.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tools.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private final AuthService authService;
    private final ObjectMapper objectMapper;

    public AuthController(AuthService authService, ObjectMapper objectMapper) {
        this.authService = authService;
        this.objectMapper = objectMapper;
    }

    // =========================
    // REGISTER
    // =========================
    @PostMapping(value = "/register", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<UserResponse> register(
            @RequestPart("user") String userJson,
            @RequestPart(value = "image", required = false) MultipartFile image) throws Exception {

        UserRequest request = objectMapper.readValue(userJson, UserRequest.class);

        UserResponse response = authService.register(request, image);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // =========================
    // LOGIN
    // =========================
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {

        AuthResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }
}