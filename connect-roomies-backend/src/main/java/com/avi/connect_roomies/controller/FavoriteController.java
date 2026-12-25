package com.avi.connect_roomies.controller;

import com.avi.connect_roomies.dto.FavoriteResponse;
import com.avi.connect_roomies.service.FavoriteService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
@CrossOrigin
public class FavoriteController {

    private final FavoriteService favoriteService;

    public FavoriteController(FavoriteService favoriteService) {
        this.favoriteService = favoriteService;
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
    // ADD FAVORITE
    // =========================
    @PostMapping("/{roomId}")
    public ResponseEntity<FavoriteResponse> addFavorite(
            HttpServletRequest request,
            @PathVariable Long roomId) {

        Long userId = getUserId(request);

        FavoriteResponse response =
                favoriteService.addFavorite(userId, roomId);

        return ResponseEntity.ok(response);
    }

    // =========================
    // REMOVE FAVORITE
    // =========================
    @DeleteMapping("/{roomId}")
    public ResponseEntity<String> removeFavorite(
            HttpServletRequest request,
            @PathVariable Long roomId) {

        Long userId = getUserId(request);

        favoriteService.removeFavorite(userId, roomId);

        return ResponseEntity.ok("Removed from favorites");
    }

    // =========================
    // GET ALL FAVORITES
    // =========================
    @GetMapping
    public ResponseEntity<List<FavoriteResponse>> getFavorites(
            HttpServletRequest request) {

        Long userId = getUserId(request);

        List<FavoriteResponse> favorites =
                favoriteService.getUserFavorites(userId);

        return ResponseEntity.ok(favorites);
    }

    // =========================
    // CHECK FAVORITE
    // =========================
    @GetMapping("/check/{roomId}")
    public ResponseEntity<Boolean> isFavorite(
            HttpServletRequest request,
            @PathVariable Long roomId) {

        Long userId = getUserId(request);

        boolean isFav = favoriteService.isFavorite(userId, roomId);

        return ResponseEntity.ok(isFav);
    }

    // =========================
    // TOGGLE FAVORITE
    // =========================
    @PostMapping("/toggle/{roomId}")
    public ResponseEntity<Boolean> toggleFavorite(
            HttpServletRequest request,
            @PathVariable Long roomId) {

        Long userId = getUserId(request);

        boolean status =
                favoriteService.toggleFavorite(userId, roomId);

        return ResponseEntity.ok(status);
    }
}