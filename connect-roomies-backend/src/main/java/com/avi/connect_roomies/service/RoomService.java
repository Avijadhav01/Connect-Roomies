package com.avi.connect_roomies.service;

import com.avi.connect_roomies.dto.RoomResponse;
import com.avi.connect_roomies.dto.UserResponse;
import com.avi.connect_roomies.model.RequestStatus;
import com.avi.connect_roomies.model.Room;
import com.avi.connect_roomies.model.RoomRequest;
import com.avi.connect_roomies.model.User;
import com.avi.connect_roomies.repository.*;
import com.avi.connect_roomies.util.UserMapper;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class RoomService {

    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final CloudinaryService cloudinaryService;
    private final RoomRequestRepository roomRequestRepository;
    private final FavoriteRepository favoriteRepository;
    private final MessageRepository messageRepository;

    public RoomService(RoomRepository roomRepository,
                       UserRepository userRepository,
                       CloudinaryService cloudinaryService,
                       RoomRequestRepository roomRequestRepository,
                       FavoriteRepository favoriteRepository,
                       MessageRepository messageRepository) {

        this.roomRepository = roomRepository;
        this.userRepository = userRepository;
        this.cloudinaryService = cloudinaryService;
        this.roomRequestRepository = roomRequestRepository;
        this.favoriteRepository = favoriteRepository;
        this.messageRepository = messageRepository;
    }

    // =========================
    // CREATE ROOM
    // =========================
    public RoomResponse createRoom(Room room,
                                   MultipartFile imageFile,
                                   Long userId) {

        User owner = getUser(userId);

        if (imageFile != null && !imageFile.isEmpty()) {

            try {

                String imageUrl =
                        cloudinaryService.uploadImage(imageFile);

                room.setImageUrl(imageUrl);

            } catch (Exception e) {

                throw new ResponseStatusException(
                        HttpStatus.INTERNAL_SERVER_ERROR,
                        "Image upload failed"
                );
            }
        }

        room.setOwner(owner);

        Room saved = roomRepository.save(room);

        return mapToRoomResponse(saved);
    }

    // =========================
    // GET ALL ROOMS
    // =========================
    public List<RoomResponse> getAllRooms() {

        return roomRepository.findAll()
                .stream()
                .map(this::mapToRoomResponse)
                .toList();
    }

    // =========================
    // GET ROOM BY ID
    // =========================
    public RoomResponse getRoomById(Long id) {

        return mapToRoomResponse(getRoom(id));
    }

    // =========================
    // UPDATE ROOM
    // =========================
    public RoomResponse updateRoom(Long id,
                                   Room updatedRoom,
                                   Long userId) {

        Room room = getRoom(id);

        if (!room.getOwner().getId().equals(userId)) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only room owner can update this room"
            );
        }

        // =========================
        // BASIC INFORMATION
        // =========================

        room.setTitle(updatedRoom.getTitle());
        room.setDescription(updatedRoom.getDescription());
        room.setRent(updatedRoom.getRent());
        room.setLocation(updatedRoom.getLocation());
        room.setAvailable(updatedRoom.isAvailable());


        // =========================
        // ROOM DETAILS
        // =========================

        room.setRoomType(updatedRoom.getRoomType());

        room.setFurnished(updatedRoom.getFurnished());

        room.setAmenities(updatedRoom.getAmenities());

        room.setFoodPreference(updatedRoom.getFoodPreference());

        room.setSmokingAllowed(updatedRoom.getSmokingAllowed());

        room.setPetsAllowed(updatedRoom.getPetsAllowed());

        room.setPreferredGender(updatedRoom.getPreferredGender());

        room.setTotalCapacity(updatedRoom.getTotalCapacity());

        room.setAvailableSlots(updatedRoom.getAvailableSlots());


        return mapToRoomResponse(
                roomRepository.save(room)
        );
    }

    // =========================
    // DELETE ROOM
    // =========================
    public void deleteRoom(Long id,
                           Long userId,
                           String role) {

        Room room = getRoom(id);

        boolean isAdmin = "ROLE_ADMIN".equals(role);

        boolean isOwner =
                room.getOwner().getId().equals(userId);

        if (!isAdmin && !isOwner) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only owner or admin can delete this room"
            );
        }

        Long roomId = room.getId();

        String imageUrl = room.getImageUrl();

        // Database cleanup
        roomRequestRepository.deleteByRoomId(roomId);

        favoriteRepository.deleteByRoomId(roomId);

        messageRepository.deleteByRoomId(roomId);

        List<User> users = userRepository.findByRoomId(roomId);

        for (User user : users) {
            user.setRoom(null);
            user.setJoinedAt(null);
        }

        userRepository.saveAll(users);
        roomRepository.deleteById(roomId);

        // Cloudinary cleanup
        try {

            if (imageUrl != null && !imageUrl.isBlank()) {

                cloudinaryService.deleteImage(imageUrl);
            }

        } catch (Exception e) {

            System.err.println(
                    "Cloudinary delete failed: "
                            + e.getMessage()
            );
        }
    }

    // =========================
    // SEARCH ROOMS
    // =========================
    public List<RoomResponse> searchRoomsFlexible(
            String location,
            Integer min,
            Integer max,
            Boolean available) {

        List<Room> rooms;

        if (location != null &&
                min != null &&
                max != null &&
                available != null) {

            rooms =
                    roomRepository
                            .findByLocationIgnoreCaseAndRentBetweenAndAvailable(
                                    location,
                                    min,
                                    max,
                                    available
                            );

        } else if (location != null) {

            rooms =
                    roomRepository
                            .findByLocationIgnoreCase(location);

        } else if (min != null && max != null) {

            rooms =
                    roomRepository
                            .findByRentBetween(min, max);

        } else if (available != null) {

            rooms =
                    roomRepository
                            .findByAvailable(available);

        } else {

            rooms = roomRepository.findAll();
        }

        return rooms.stream()
                .map(this::mapToRoomResponse)
                .toList();
    }

    // =========================
    // ROOM MEMBERS
    // =========================
    public List<UserResponse> getRoomMembers(Long roomId) {

        Room room = getRoom(roomId);

        return room.getMembers()
                .stream()
                .map(UserMapper::toResponse)
                .toList();
    }

    // =========================
    // REMOVE USER FROM ROOM
    // =========================
    public void removeUserFromRoom(Long roomId,
                                   Long userId,
                                   Long loggedInUser) {

        Room room = getRoom(roomId);

        User user = getUser(userId);

        boolean isOwner =
                room.getOwner().getId().equals(loggedInUser);

        boolean isSelf =
                userId.equals(loggedInUser);

        if (!isOwner && !isSelf) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to remove this user"
            );
        }

        if (user.getRoom() == null ||
                !user.getRoom().getId().equals(roomId)) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "User is not part of this room"
            );
        }

        // Update request status
        List<RoomRequest> requests =
                roomRequestRepository
                        .findByRequesterIdAndRoomId(
                                userId,
                                roomId
                        );

        if (!requests.isEmpty()) {

            RoomRequest latestRequest =
                    requests.get(requests.size() - 1);

            latestRequest.setStatus(
                    RequestStatus.REJECTED
            );

            roomRequestRepository.save(latestRequest);
        }

        // Remove user from room
        user.setRoom(null);

        user.setJoinedAt(null);

        userRepository.save(user);
    }

    // =========================
    // MY ROOM
    // =========================
    public RoomResponse getMyRoom(Long userId) {

        User user = getUser(userId);

        if (user.getRoom() == null) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "You are not assigned to any room"
            );
        }

        return mapToRoomResponse(user.getRoom());
    }

    // =========================
    // OWNER ROOMS
    // =========================
    public List<RoomResponse> getRoomsByOwner(Long ownerId) {

        return roomRepository.findByOwnerId(ownerId)
                .stream()
                .map(this::mapToRoomResponse)
                .toList();
    }

    // =========================
    // HELPER METHODS
    // =========================

    private Room getRoom(Long roomId) {

        return roomRepository.findById(roomId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Room not found with id: " + roomId
                        )
                );
    }

    private User getUser(Long userId) {

        return userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "User not found with id: " + userId
                        )
                );
    }

    // =========================
    // MAPPER
    // =========================

    private RoomResponse mapToRoomResponse(Room room) {

        return new RoomResponse(

                room.getId(),

                room.getTitle(),

                room.getDescription(),

                room.getRent(),

                room.getLocation(),

                room.isAvailable(),

                room.getImageUrl(),

                // ROOM DETAILS
                room.getRoomType(),

                room.getFurnished(),

                room.getAmenities(),

                room.getFoodPreference(),

                room.getSmokingAllowed(),

                room.getPetsAllowed(),

                room.getPreferredGender(),

                room.getTotalCapacity(),

                room.getAvailableSlots(),

                // OWNER
                room.getOwner().getId(),

                room.getOwner().getName(),

                room.getOwner().getProfileImageUrl(),

                // MEMBERS
                room.getMembers() != null
                        ? room.getMembers().size()
                        : 0
        );
    }
}