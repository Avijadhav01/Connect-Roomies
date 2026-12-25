package com.avi.connect_roomies.service;

import com.avi.connect_roomies.dto.UserResponse;
import com.avi.connect_roomies.model.User;
import com.avi.connect_roomies.repository.UserRepository;
import com.avi.connect_roomies.util.UserMapper;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final CloudinaryService cloudinaryService;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       CloudinaryService cloudinaryService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.cloudinaryService = cloudinaryService;
    }

    // =========================
    // GET ALL USERS
    // =========================
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(UserMapper::toResponse)
                .toList();
    }

    // =========================
    // GET USER BY ID
    // =========================
    public UserResponse getUserById(Long id) {

        return UserMapper.toResponse(getUser(id));
    }

    // =========================
    // DELETE USER
    // =========================
    public void deleteUser(Long id) {

        User user = getUser(id);

        userRepository.delete(user);
    }

    // =========================
    // UPDATE USER
    // =========================
    public UserResponse updateUser(Long id,
                                   User updatedUser,
                                   MultipartFile image) {

        User user = getUser(id);

        // =========================
        // BASIC INFORMATION
        // =========================

        // NAME
        if (updatedUser.getName() != null &&
                !updatedUser.getName().isBlank()) {

            user.setName(updatedUser.getName().trim());
        }

        // EMAIL
        if (updatedUser.getEmail() != null &&
                !updatedUser.getEmail().isBlank() &&
                !updatedUser.getEmail().equals(user.getEmail())) {

            if (userRepository.findByEmail(updatedUser.getEmail()).isPresent()) {

                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "Email already exists"
                );
            }

            user.setEmail(updatedUser.getEmail().trim());
        }

        // PASSWORD
        if (updatedUser.getPassword() != null &&
                !updatedUser.getPassword().isBlank()) {

            user.setPassword(
                    passwordEncoder.encode(updatedUser.getPassword())
            );
        }


        // =========================
        // BASIC PREFERENCES
        // =========================

        if (updatedUser.getCity() != null)
            user.setCity(updatedUser.getCity().trim());

        if (updatedUser.getBudget() != null)
            user.setBudget(updatedUser.getBudget());

        if (updatedUser.getAge() != null)
            user.setAge(updatedUser.getAge());

        if (updatedUser.getGender() != null)
            user.setGender(updatedUser.getGender());

        if (updatedUser.getGenderPreference() != null)
            user.setGenderPreference(updatedUser.getGenderPreference());


        // =========================
        // LIFESTYLE
        // =========================

        if (updatedUser.getSmoking() != null)
            user.setSmoking(updatedUser.getSmoking());

        if (updatedUser.getPets() != null)
            user.setPets(updatedUser.getPets());

        if (updatedUser.getDrinking() != null)
            user.setDrinking(updatedUser.getDrinking());

        if (updatedUser.getFoodPreference() != null)
            user.setFoodPreference(updatedUser.getFoodPreference());

        if (updatedUser.getCleanlinessLevel() != null)
            user.setCleanlinessLevel(updatedUser.getCleanlinessLevel());

        if (updatedUser.getOccupation() != null)
            user.setOccupation(updatedUser.getOccupation());


        // =========================
        // ROOM PREFERENCES
        // =========================

        if (updatedUser.getPreferredRoomType() != null)
            user.setPreferredRoomType(updatedUser.getPreferredRoomType());

        if (updatedUser.getPreferredFurnished() != null)
            user.setPreferredFurnished(updatedUser.getPreferredFurnished());


        // =========================
        // PROFILE
        // =========================

        if (updatedUser.getBio() != null)
            user.setBio(updatedUser.getBio());


        // =========================
        // PROFILE IMAGE
        // =========================

        if (image != null && !image.isEmpty()) {

            String imageUrl = cloudinaryService.uploadImage(image);

            user.setProfileImageUrl(imageUrl);
        }

        return UserMapper.toResponse(userRepository.save(user));
    }


    // =========================
    // LEAVE ROOM
    // =========================
    public void leaveRoom(Long userId) {

        User user = getUser(userId);

        if (user.getRoom() == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "You are not part of any room"
            );
        }

        user.setRoom(null);
        user.setJoinedAt(null);

        userRepository.save(user);
    }


    // =========================
    // HELPER METHOD
    // =========================
    private User getUser(Long userId) {

        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found with id: " + userId
                ));
    }
}