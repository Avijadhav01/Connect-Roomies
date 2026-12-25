package com.avi.connect_roomies.service;

import com.avi.connect_roomies.dto.MessageRequest;
import com.avi.connect_roomies.dto.MessageResponse;
import com.avi.connect_roomies.model.Message;
import com.avi.connect_roomies.model.Room;
import com.avi.connect_roomies.model.User;
import com.avi.connect_roomies.repository.MessageRepository;
import com.avi.connect_roomies.repository.RoomRepository;
import com.avi.connect_roomies.repository.RoomRequestRepository;
import com.avi.connect_roomies.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class MessageServiceImpl implements MessageService {

    private final MessageRepository messageRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final RoomRequestRepository roomRequestRepository;

    @Override
    public MessageResponse sendMessage(Long roomId,
                                       Long receiverId,
                                       MessageRequest request,
                                       Long currentUserId) {

        User currentUser = getUserById(currentUserId);
        Room room = getRoomById(roomId);
        User receiver = getUserById(receiverId);

        validateChatAccess(room, currentUser, receiverId, receiver);

        Message message = new Message();
        message.setRoom(room);
        message.setSender(currentUser);
        message.setReceiver(receiver);
        message.setContent(request.getContent());
        message.setSentAt(LocalDateTime.now());
        message.setRead(false);

        Message savedMessage = messageRepository.save(message);

        return toResponse(savedMessage);
    }

    @Override
    public List<MessageResponse> getMessages(Long roomId,
                                             Long userId,
                                             Authentication authentication) {

        User currentUser = getUserByEmail(authentication.getName());
        Room room = getRoomById(roomId);

        boolean isOwner = room.getOwner().getId().equals(currentUser.getId());

        if (isOwner) {
            if (!roomRequestRepository.existsByRoomIdAndRequesterId(roomId, userId)) {
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "Invalid user"
                );
            }

        } else {

            if (!roomRequestRepository.existsByRoomAndRequester(room, currentUser)) {
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "Access denied"
                );
            }

            if (!room.getOwner().getId().equals(userId)) {
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "Invalid user"
                );
            }
        }

        return messageRepository.findChatMessages(
                        roomId,
                        currentUser.getId(),
                        userId
                )
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public void markMessagesAsRead(Long roomId,
                                   Long userId,
                                   Authentication authentication) {

        User currentUser = getUserByEmail(authentication.getName());

        List<Message> unreadMessages =
                messageRepository.findByRoom_IdAndSender_IdAndReceiver_IdAndIsReadFalse(
                        roomId,
                        userId,
                        currentUser.getId()
                );

        unreadMessages.forEach(message -> message.setRead(true));

        messageRepository.saveAll(unreadMessages);
    }

    // =========================
    // HELPER METHODS
    // =========================

    private User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));
    }

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));
    }

    private Room getRoomById(Long roomId) {
        return roomRepository.findById(roomId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Room not found"
                ));
    }

    private void validateChatAccess(Room room,
                                    User currentUser,
                                    Long receiverId,
                                    User receiver) {

        boolean isOwner = room.getOwner().getId().equals(currentUser.getId());

        if (isOwner) {

            boolean validRequester =
                    roomRequestRepository.existsByRoomIdAndRequesterId(
                            room.getId(),
                            receiverId
                    );

            if (!validRequester) {
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "User has not requested this room"
                );
            }

        } else {

            boolean hasRequested =
                    roomRequestRepository.existsByRoomAndRequester(
                            room,
                            currentUser
                    );

            if (!hasRequested) {
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "You have not requested this room"
                );
            }

            if (!receiver.getId().equals(room.getOwner().getId())) {
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "You can only message the room owner"
                );
            }
        }
    }

    // =========================
    // MAPPER
    // =========================

    private MessageResponse toResponse(Message message) {

        return MessageResponse.builder()
                .id(message.getId())
                .roomId(message.getRoom().getId())
                .senderId(message.getSender().getId())
                .receiverId(message.getReceiver().getId())
                .senderName(message.getSender().getName())
                .content(message.getContent())
                .sentAt(message.getSentAt())
                .build();
    }
}