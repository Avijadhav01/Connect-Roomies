package com.avi.connect_roomies.service;

import com.avi.connect_roomies.dto.RoomRequestResponse;
import com.avi.connect_roomies.model.RequestStatus;
import com.avi.connect_roomies.model.Room;
import com.avi.connect_roomies.model.RoomRequest;
import com.avi.connect_roomies.model.User;
import com.avi.connect_roomies.repository.RoomRepository;
import com.avi.connect_roomies.repository.RoomRequestRepository;
import com.avi.connect_roomies.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class RoomRequestService {

    private final RoomRequestRepository requestRepository;
    private final UserRepository userRepository;
    private final RoomRepository roomRepository;

    public RoomRequestService(RoomRequestRepository requestRepository,
                              UserRepository userRepository,
                              RoomRepository roomRepository) {
        this.requestRepository = requestRepository;
        this.userRepository = userRepository;
        this.roomRepository = roomRepository;
    }

    // =========================
    // SEND REQUEST
    // =========================
    public RoomRequestResponse sendRequest(Long userId, Long roomId) {

        User user = getUser(userId);
        Room room = getRoom(roomId);

        // User already in a room
        if (user.getRoom() != null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "You are already part of a room"
            );
        }

        // Existing requests for this room
        List<RoomRequest> existingRequests =
                requestRepository.findByRequesterIdAndRoomId(userId, roomId);

        if (!existingRequests.isEmpty()) {

            RoomRequest latestRequest =
                    existingRequests.get(existingRequests.size() - 1);

            // Already pending
            if (latestRequest.getStatus() == RequestStatus.PENDING) {
                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "Request already pending"
                );
            }

            // Already accepted and still in room
            if (latestRequest.getStatus() == RequestStatus.ACCEPTED &&
                    user.getRoom() != null &&
                    user.getRoom().getId().equals(roomId)) {

                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "You are already in this room"
                );
            }

            // Reuse old request
            latestRequest.setStatus(RequestStatus.PENDING);

            return mapToResponse(requestRepository.save(latestRequest));
        }

        // Create new request
        RoomRequest request = new RoomRequest();
        request.setRequester(user);
        request.setRoom(room);
        request.setStatus(RequestStatus.PENDING);

        return mapToResponse(requestRepository.save(request));
    }

    // =========================
    // OWNER REQUESTS
    // =========================
    public List<RoomRequestResponse> getRequestsForOwner(Long ownerId) {

        return requestRepository.findAll()
                .stream()
                .filter(r -> r.getRoom().getOwner().getId().equals(ownerId))
                .map(this::mapToResponse)
                .toList();
    }

    // =========================
    // ACCEPT REQUEST
    // =========================
    public RoomRequestResponse acceptRequest(Long requestId, Long ownerId) {

        RoomRequest request = getRequest(requestId);
        Room room = request.getRoom();

        if (!room.getOwner().getId().equals(ownerId)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only room owner can accept request"
            );
        }

        User user = request.getRequester();

        if (user.getRoom() != null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "User already in a room"
            );
        }

        user.setRoom(room);
        user.setJoinedAt(LocalDateTime.now());
        userRepository.save(user);

        request.setStatus(RequestStatus.ACCEPTED);

        return mapToResponse(requestRepository.save(request));
    }

    // =========================
    // REJECT REQUEST
    // =========================
    public RoomRequestResponse rejectRequest(Long requestId, Long ownerId) {

        RoomRequest request = getRequest(requestId);

        if (!request.getRoom().getOwner().getId().equals(ownerId)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only owner can reject request"
            );
        }

        request.setStatus(RequestStatus.REJECTED);

        return mapToResponse(requestRepository.save(request));
    }

    // =========================
    // CHECK REQUEST EXISTS
    // =========================
    public boolean hasUserRequested(Long userId, Long roomId) {
        return requestRepository.existsByRequesterIdAndRoomId(userId, roomId);
    }

    // =========================
    // GET REQUEST STATUS
    // =========================
    public String getRequestStatus(Long userId, Long roomId) {

        List<RoomRequest> requests =
                requestRepository.findByRequesterIdAndRoomId(userId, roomId);

        if (requests.isEmpty()) {
            return "NONE";
        }

        RoomRequest latestRequest =
                requests.get(requests.size() - 1);

        return latestRequest.getStatus().name();
    }

    // =========================
    // HELPER METHODS
    // =========================
    private User getUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found with id: " + userId
                ));
    }

    private Room getRoom(Long roomId) {
        return roomRepository.findById(roomId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Room not found with id: " + roomId
                ));
    }

    private RoomRequest getRequest(Long requestId) {
        return requestRepository.findById(requestId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Request not found with id: " + requestId
                ));
    }

    // =========================
    // MAPPER
    // =========================
    private RoomRequestResponse mapToResponse(RoomRequest request) {

        Room room = request.getRoom();

        return new RoomRequestResponse(
                request.getId(),
                request.getRequester().getId(),
                request.getRequester().getName(),
                room.getId(),
                room.getTitle(),
                room.getOwner().getId(),
                request.getStatus()
        );
    }
}