package com.avi.connect_roomies.service;

import com.avi.connect_roomies.dto.MessageRequest;
import com.avi.connect_roomies.dto.MessageResponse;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface MessageService {

    MessageResponse sendMessage(Long roomId,
                                Long userId,
                                MessageRequest request,
                                Long id);

    List<MessageResponse> getMessages(Long roomId,
                                      Long userId,
                                      Authentication authentication);

    void markMessagesAsRead(Long roomId,
                            Long userId,
                            Authentication authentication);

}
