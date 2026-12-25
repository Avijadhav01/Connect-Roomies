package com.avi.connect_roomies.controller;

import com.avi.connect_roomies.dto.RoomResponse;
import com.avi.connect_roomies.dto.UserResponse;
import com.avi.connect_roomies.model.User;
import com.avi.connect_roomies.service.OnlineUserService;
import com.avi.connect_roomies.service.RoomService;
import com.avi.connect_roomies.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    private final UserService userService;
    private final RoomService roomService;
    private final OnlineUserService onlineUserService;
    private final ObjectMapper objectMapper;

    public UserController(UserService userService,
                          RoomService roomService,
                          OnlineUserService onlineUserService,
                          ObjectMapper objectMapper) {
        this.userService = userService;
        this.roomService = roomService;
        this.onlineUserService = onlineUserService;
        this.objectMapper = objectMapper;
    }

    // =========================
    // GET USER ID
    // =========================
    private Long getUserId(HttpServletRequest request) {

        Long userId = (Long) request.getAttribute("userId");

        if (userId == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "User is not authenticated"
            );
        }

        return userId;
    }

    // =========================
    // GET USER BY ID
    // =========================
    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(@PathVariable Long id) {

        return ResponseEntity.ok(
                userService.getUserById(id)
        );
    }

    // =========================
    // GET MY PROFILE
    // =========================
    @GetMapping("/me")
    public ResponseEntity<UserResponse> getMyProfile(
            HttpServletRequest request) {

        Long userId = getUserId(request);

        return ResponseEntity.ok(
                userService.getUserById(userId)
        );
    }

    // =========================
    // UPDATE USER
    // =========================
    @PutMapping(value = "/me",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<UserResponse> updateUser(
            HttpServletRequest request,
            @RequestPart("user") String userJson,
            @RequestPart(value = "image", required = false) MultipartFile image)
            throws Exception {

        Long userId = getUserId(request);

        User updatedUser =
                objectMapper.readValue(userJson, User.class);

        return ResponseEntity.ok(
                userService.updateUser(userId, updatedUser, image)
        );
    }

    // =========================
    // DELETE USER
    // =========================
    @DeleteMapping("/me")
    public ResponseEntity<Void> deleteUser(
            HttpServletRequest request) {

        Long userId = getUserId(request);

        userService.deleteUser(userId);

        return ResponseEntity.noContent().build();
    }

    // =========================
    // MY ROOM
    // =========================
    @GetMapping("/my-room")
    public ResponseEntity<RoomResponse> getMyRoom(
            HttpServletRequest request) {

        Long userId = getUserId(request);

        return ResponseEntity.ok(
                roomService.getMyRoom(userId)
        );
    }

    // =========================
    // LEAVE ROOM
    // =========================
    @PutMapping("/leave-room")
    public ResponseEntity<Void> leaveRoom(
            HttpServletRequest request) {

        Long userId = getUserId(request);

        userService.leaveRoom(userId);

        return ResponseEntity.noContent().build();
    }

    // =========================
    // MY ROOMS (OWNER)
    // =========================
    @GetMapping("/my-rooms")
    public ResponseEntity<List<RoomResponse>> getMyRooms(
            HttpServletRequest request) {

        Long userId = getUserId(request);

        return ResponseEntity.ok(
                roomService.getRoomsByOwner(userId)
        );
    }

    // =========================
    // ONLINE STATUS
    // =========================
    @GetMapping("/{id}/online")
    public ResponseEntity<Boolean> isOnline(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                onlineUserService.isOnline(id)
        );
    }
}