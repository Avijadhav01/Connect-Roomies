package com.avi.connect_roomies.repository;

import com.avi.connect_roomies.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {
    @Query("""

            SELECT m
FROM Message m
WHERE m.room.id = :roomId
AND (
      (m.sender.id = :currentUserId AND m.receiver.id = :userId)
   OR (m.sender.id = :userId AND m.receiver.id = :currentUserId)
)
ORDER BY m.sentAt
""")
    List<Message> findChatMessages(
            @Param("roomId") Long roomId,
            @Param("currentUserId") Long currentUserId,
            @Param("userId") Long userId
    );

    void deleteByRoomId(Long roomId);


    List<Message> findByRoom_IdAndSender_IdAndReceiver_IdAndIsReadFalse(
            Long roomId,
            Long senderId,
            Long receiverId
    );
}
