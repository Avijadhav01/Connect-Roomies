package com.avi.connect_roomies.service;

import com.avi.connect_roomies.dto.FavoriteResponse;
import com.avi.connect_roomies.model.Favorite;
import com.avi.connect_roomies.model.Room;
import com.avi.connect_roomies.model.User;
import com.avi.connect_roomies.repository.FavoriteRepository;
import com.avi.connect_roomies.repository.RoomRepository;
import com.avi.connect_roomies.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final UserRepository userRepository;
    private final RoomRepository roomRepository;

    public FavoriteService(FavoriteRepository favoriteRepository,
                           UserRepository userRepository,
                           RoomRepository roomRepository) {
        this.favoriteRepository = favoriteRepository;
        this.userRepository = userRepository;
        this.roomRepository = roomRepository;
    }

    // =========================
    // ADD TO FAVORITES
    // =========================
    public FavoriteResponse addFavorite(Long userId, Long roomId) {

        if (favoriteRepository.existsByUserIdAndRoomId(userId, roomId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Room is already in favorites"
            );
        }

        User user = getUser(userId);
        Room room = getRoom(roomId);

        Favorite favorite = new Favorite();
        favorite.setUser(user);
        favorite.setRoom(room);

        return mapToResponse(favoriteRepository.save(favorite));
    }

    // =========================
    // REMOVE FROM FAVORITES
    // =========================
    @Transactional
    public void removeFavorite(Long userId, Long roomId) {

        int deleted = favoriteRepository.deleteByUserIdAndRoomId(userId, roomId);

        if (deleted == 0) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Favorite not found"
            );
        }
    }

    // =========================
    // GET USER FAVORITES
    // =========================
    public List<FavoriteResponse> getUserFavorites(Long userId) {

        getUser(userId);

        return favoriteRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // =========================
    // CHECK FAVORITE
    // =========================
    public boolean isFavorite(Long userId, Long roomId) {
        return favoriteRepository.existsByUserIdAndRoomId(userId, roomId);
    }

    // =========================
    // TOGGLE FAVORITE
    // =========================
    @Transactional
    public boolean toggleFavorite(Long userId, Long roomId) {

        boolean exists = favoriteRepository.existsByUserIdAndRoomId(userId, roomId);

        if (exists) {
            favoriteRepository.deleteByUserIdAndRoomId(userId, roomId);
            return false;
        }

        addFavorite(userId, roomId);
        return true;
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

    // =========================
    // MAPPER
    // =========================
    private FavoriteResponse mapToResponse(Favorite favorite) {
        Room room = favorite.getRoom();

        return new FavoriteResponse(
                room.getId(),
                room.getTitle(),
                room.getRent(),
                room.getLocation(),
                favorite.getCreatedAt(),
                room.getImageUrl()
        );
    }
}