package com.avi.connect_roomies.repository;

import com.avi.connect_roomies.model.RequestStatus;
import com.avi.connect_roomies.model.Room;
import com.avi.connect_roomies.model.RoomRequest;
import com.avi.connect_roomies.model.User;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RoomRequestRepository extends JpaRepository<RoomRequest, Long> {

    // 📥 All requests for a room
    List<RoomRequest> findByRoomId(Long roomId);

    // 👤 All requests by a user
    List<RoomRequest> findByRequesterId(Long userId);

    // ⏳ Pending requests for a room
    List<RoomRequest> findByRoomIdAndStatus(Long roomId, RequestStatus status);

    // 🚫 Prevent duplicate request
    boolean existsByRequesterIdAndRoomId(Long requesterId, Long roomId);

    List<RoomRequest> findByRequesterIdAndRoomId(Long requesterId, Long roomId);

    // 🔥 NEW: check pending requests by user
    List<RoomRequest> findByRequesterIdAndStatus(Long requesterId, RequestStatus status);

    // 🔥 NEW: owner dashboard (all requests for rooms owned by user)
    List<RoomRequest> findByRoom_Owner_Id(Long ownerId);

    boolean existsByRoomAndRequester(Room room, User requester);

    boolean existsByRoomIdAndRequesterId(Long roomId, Long requesterId);

    boolean existsByRequesterIdAndStatus(Long requesterId, RequestStatus status);
    int countByRoomOwnerIdAndStatus(Long ownerId, RequestStatus status);

    @Modifying
    @Transactional
    @Query("DELETE FROM RoomRequest r WHERE r.room.id = :roomId")
    void deleteByRoomId(@Param("roomId") Long roomId);
}