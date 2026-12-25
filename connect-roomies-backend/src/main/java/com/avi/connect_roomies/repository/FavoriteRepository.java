package com.avi.connect_roomies.repository;

import com.avi.connect_roomies.model.Favorite;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    boolean existsByUserIdAndRoomId(Long userId, Long roomId);

    Optional<Favorite> findByUserIdAndRoomId(Long userId, Long roomId);

    int deleteByUserIdAndRoomId(Long userId, Long roomId);

    List<Favorite> findByUserIdOrderByCreatedAtDesc(Long userId);

    @Modifying
    @Transactional
    @Query("DELETE FROM Favorite f WHERE f.room.id = :roomId")
    void deleteByRoomId(@Param("roomId") Long roomId);
}