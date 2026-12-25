package com.avi.connect_roomies.util;

import com.avi.connect_roomies.dto.UserResponse;
import com.avi.connect_roomies.model.User;

public class UserMapper {

    public static UserResponse toResponse(User user) {

        return new UserResponse(

                // ================= BASIC =================

                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getProfileImageUrl(),

                // ================= BASIC PREFERENCES =================

                user.getCity(),
                user.getBudget(),
                user.getAge(),
                user.getGender(),
                user.getGenderPreference(),

                // ================= LIFESTYLE =================

                user.getSmoking(),
                user.getPets(),
                user.getDrinking(),
                user.getFoodPreference(),
                user.getCleanlinessLevel(),
                user.getOccupation(),

                // ================= ROOM PREFERENCES =================

                user.getPreferredRoomType(),
                user.getPreferredFurnished(),

                // ================= PROFILE =================

                user.getBio(),

                // ================= CURRENT ROOM =================

                user.getRoom() != null
                        ? user.getRoom().getId()
                        : null
        );
    }
}