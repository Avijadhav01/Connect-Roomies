package com.avi.connect_roomies;

import com.avi.connect_roomies.dto.UserResponse;
import com.avi.connect_roomies.model.User;
import com.avi.connect_roomies.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.avi.connect_roomies.service.UserService;

import org.junit.jupiter.api.Test;
import org.mockito.junit.jupiter.MockitoExtension;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;


import java.util.List;


    @ExtendWith(MockitoExtension.class)
    class UserServiceTest {

        @Mock
        UserRepository userRepository;

        @Mock
        PasswordEncoder passwordEncoder;

        @InjectMocks
        UserService userService;

        @Test
        void testGetAllUsers() {

            User user = new User();
            user.setId(1L);
            user.setName("Avi");

            when(userRepository.findAll())
                    .thenReturn(List.of(user));

            List<UserResponse> result = userService.getAllUsers();

//            assertEquals(1, result.size());
//            assertNotNull(result);
//            assertFalse(result.isEmpty());
//            assertTrue(result.size() >= 1);
//            assertNull(result);
            assertNotNull(result);
        }
    }

