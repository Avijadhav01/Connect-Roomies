package com.avi.connect_roomies.dto;

import com.avi.connect_roomies.model.RoomType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse {

    private Long id;

    private String name;
    private String email;

    private String profileImageUrl;

    // ================= BASIC =================

    private String city;
    private Integer budget;

    private Integer age;
    private String gender;
    private String genderPreference;

    // ================= LIFESTYLE =================

    private Boolean smoking;
    private Boolean pets;
    private Boolean drinking;

    private String foodPreference;
    private Integer cleanlinessLevel;

    private String occupation;

    // ================= ROOM PREFERENCES =================

    private RoomType preferredRoomType;
    private Boolean preferredFurnished;

    // ================= PROFILE =================

    private String bio;

    // ================= CURRENT ROOM =================

    private Long roomId;
}