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
public class RoomResponse {

    private Long id;

    private String title;
    private String description;

    private int rent;
    private String location;

    private boolean available;
    private String imageUrl;

    // ================= ROOM DETAILS =================

    private RoomType roomType;
    private Boolean furnished;

    private String amenities;

    private String foodPreference;

    private Boolean smokingAllowed;
    private Boolean petsAllowed;

    private String preferredGender;

    private Integer totalCapacity;
    private Integer availableSlots;

    // ================= OWNER =================

    private Long ownerId;
    private String ownerName;
    private String ownerProfileImageUrl;

    // ================= MEMBERS =================

    private int memberCount;
}