package com.avi.connect_roomies.controller;

import com.avi.connect_roomies.dto.RoomResponse;
import com.avi.connect_roomies.dto.UserResponse;
import com.avi.connect_roomies.model.Room;
import com.avi.connect_roomies.service.CloudinaryService;
import com.avi.connect_roomies.service.RoomService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin
public class RoomController {

    private final RoomService roomService;
    private final CloudinaryService cloudinaryService;

    public RoomController(RoomService roomService,
                          CloudinaryService cloudinaryService) {
        this.roomService = roomService;
        this.cloudinaryService = cloudinaryService;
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
    // CREATE ROOM
    // =========================
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<RoomResponse> createRoom(
            HttpServletRequest request,
            @RequestPart("room") Room room,
            @RequestPart(value = "image", required = false) MultipartFile imageFile) {

        Long userId = getUserId(request);

        RoomResponse response =
                roomService.createRoom(room, imageFile, userId);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // =========================
    // UPLOAD IMAGE
    // =========================
    @PostMapping("/upload-image")
    public ResponseEntity<String> uploadImage(
            @RequestParam MultipartFile file) {

        String url = cloudinaryService.uploadImage(file);

        return ResponseEntity.ok(url);
    }

    // =========================
    // GET ALL ROOMS
    // =========================
    @GetMapping
    public ResponseEntity<List<RoomResponse>> getAllRooms() {
        return ResponseEntity.ok(roomService.getAllRooms());
    }

    // =========================
    // GET ROOM BY ID
    // =========================
    @GetMapping("/{id}")
    public ResponseEntity<RoomResponse> getRoomById(
            @PathVariable Long id) {

        return ResponseEntity.ok(roomService.getRoomById(id));
    }

    // =========================
    // SEARCH ROOMS
    // =========================
    @GetMapping("/search")
    public ResponseEntity<List<RoomResponse>> searchRooms(
            @RequestParam(required = false) String location,
            @RequestParam(required = false) Integer min,
            @RequestParam(required = false) Integer max,
            @RequestParam(required = false) Boolean available) {

        return ResponseEntity.ok(
                roomService.searchRoomsFlexible(location, min, max, available)
        );
    }

    // =========================
    // UPDATE ROOM
    // =========================
    @PutMapping("/{id}")
    public ResponseEntity<RoomResponse> updateRoom(
            HttpServletRequest request,
            @PathVariable Long id,
            @RequestBody Room room) {

        Long userId = getUserId(request);

        return ResponseEntity.ok(
                roomService.updateRoom(id, room, userId)
        );
    }

    // =========================
    // DELETE ROOM
    // =========================
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRoom(
            HttpServletRequest request,
            @PathVariable Long id) {

        Long userId = getUserId(request);
        String role = (String) request.getAttribute("role");

        roomService.deleteRoom(id, userId, role);

        return ResponseEntity.noContent().build();
    }

    // =========================
    // GET ROOM MEMBERS
    // =========================
    @GetMapping("/{roomId}/members")
    public ResponseEntity<List<UserResponse>> getRoomMembers(
            @PathVariable Long roomId) {

        return ResponseEntity.ok(
                roomService.getRoomMembers(roomId)
        );
    }

    // =========================
    // REMOVE USER FROM ROOM
    // =========================
    @DeleteMapping("/{roomId}/members/{userId}")
    public ResponseEntity<Void> removeUser(
            HttpServletRequest request,
            @PathVariable Long roomId,
            @PathVariable Long userId) {

        Long loggedInUser = getUserId(request);

        roomService.removeUserFromRoom(roomId, userId, loggedInUser);

        return ResponseEntity.noContent().build();
    }
}