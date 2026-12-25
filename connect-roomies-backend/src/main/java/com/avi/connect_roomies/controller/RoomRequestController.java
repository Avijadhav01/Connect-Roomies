package com.avi.connect_roomies.controller;

import com.avi.connect_roomies.dto.RoomRequestNotification;
import com.avi.connect_roomies.dto.RoomRequestResponse;
import com.avi.connect_roomies.model.Room;
import com.avi.connect_roomies.model.User;
import com.avi.connect_roomies.repository.RoomRequestRepository;
import com.avi.connect_roomies.repository.RoomRepository;
import com.avi.connect_roomies.service.RoomRequestService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/room-requests")
@CrossOrigin
public class RoomRequestController {

    private final RoomRequestService requestService;
    private final RoomRequestRepository requestRepository;
    private final SimpMessagingTemplate messagingTemplate;
    private final RoomRepository roomRepository;

    public RoomRequestController(RoomRequestService requestService,
                                 RoomRequestRepository requestRepository,
                                 SimpMessagingTemplate messagingTemplate,
                                 RoomRepository roomRepository) {
        this.requestService = requestService;
        this.requestRepository = requestRepository;
        this.messagingTemplate = messagingTemplate;
        this.roomRepository = roomRepository;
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
    // SEND REQUEST
    // =========================
    @PostMapping("/{roomId}")
    public ResponseEntity<RoomRequestResponse> sendRequest(
            HttpServletRequest request,
            @PathVariable Long roomId) {

        Long userId = getUserId(request);

        // Save request
        RoomRequestResponse response =
                requestService.sendRequest(userId, roomId);

        // Get room owner
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Room not found"
                ));

        // Send real-time notification to owner
        messagingTemplate.convertAndSend(
                "/topic/room-requests/" + room.getOwner().getId(),
                new RoomRequestNotification(
                        "REQUEST_SENT",
                        roomId,
                        userId,
                        response.getUserName(),
                        response.getUserName() + " sent a room request"
                )
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // =========================
    // OWNER REQUESTS
    // =========================
    @GetMapping("/owner")
    public ResponseEntity<List<RoomRequestResponse>> getOwnerRequests(
            HttpServletRequest request) {

        Long ownerId = getUserId(request);

        return ResponseEntity.ok(
                requestService.getRequestsForOwner(ownerId)
        );
    }

    // =========================
    // ACCEPT REQUEST
    // =========================
    @PutMapping("/{id}/accept")
    public ResponseEntity<RoomRequestResponse> accept(
            HttpServletRequest request,
            @PathVariable Long id) {

        Long ownerId = getUserId(request);

        RoomRequestResponse response =
                requestService.acceptRequest(id, ownerId);

        // Notify requester
        messagingTemplate.convertAndSend(
                "/topic/room-requests/" + response.getUserId(),
                new RoomRequestNotification(
                        "REQUEST_ACCEPTED",
                        response.getRoomId(),
                        ownerId,
                        response.getRoomTitle(),
                        "Your request for \"" +
                                response.getRoomTitle() +
                                "\" was accepted"
                )
        );

        return ResponseEntity.ok(response);
    }

    // =========================
    // REJECT REQUEST
    // =========================
    @PutMapping("/{id}/reject")
    public ResponseEntity<RoomRequestResponse> reject(
            HttpServletRequest request,
            @PathVariable Long id) {

        Long ownerId = getUserId(request);

        RoomRequestResponse response =
                requestService.rejectRequest(id, ownerId);

        // Notify requester
        messagingTemplate.convertAndSend(
                "/topic/room-requests/" + response.getUserId(),
                new RoomRequestNotification(
                        "REQUEST_REJECTED",
                        response.getRoomId(),
                        ownerId,
                        response.getRoomTitle(),
                        "Your request for \"" +
                                response.getRoomTitle() +
                                "\" was rejected"
                )
        );

        return ResponseEntity.ok(response);
    }

    // =========================
    // CHECK REQUEST EXISTS
    // =========================
    @GetMapping("/exists")
    public ResponseEntity<Boolean> checkRequest(
            HttpServletRequest request,
            @RequestParam Long roomId) {

        Long userId = getUserId(request);

        return ResponseEntity.ok(
                requestService.hasUserRequested(userId, roomId)
        );
    }

    // =========================
    // REQUEST STATUS
    // =========================
    @GetMapping("/status")
    public ResponseEntity<String> getRequestStatus(
            HttpServletRequest request,
            @RequestParam Long roomId) {

        Long userId = getUserId(request);

        return ResponseEntity.ok(
                requestService.getRequestStatus(userId, roomId)
        );
    }

    // =========================
    // COUNT PENDING REQUESTS
    // =========================
    @GetMapping("/count")
    public ResponseEntity<Integer> getPendingRequestCount(
            @AuthenticationPrincipal User user) {

        return ResponseEntity.ok(
                requestRepository.countByRoomOwnerIdAndStatus(
                        user.getId(),
                        com.avi.connect_roomies.model.RequestStatus.PENDING
                )
        );
    }
}