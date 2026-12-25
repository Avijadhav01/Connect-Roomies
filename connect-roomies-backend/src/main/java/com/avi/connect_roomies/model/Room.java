package com.avi.connect_roomies.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    // ================= BASIC ROOM INFORMATION =================

    @NotBlank(message = "Title is required")
    @Size(min = 3, max = 100, message = "Title must be between 3 and 100 characters")
    private String title;

    @NotBlank(message = "Description is required")
    @Size(max = 1000, message = "Description cannot exceed 1000 characters")
    private String description;

    @Positive(message = "Rent must be greater than 0")
    private int rent;

    @NotBlank(message = "Location is required")
    @Size(max = 100, message = "Location cannot exceed 100 characters")
    private String location;

    private boolean available = true;

    private String imageUrl;


    // ================= ROOM DETAILS =================

    @NotNull(message = "Room type is required")
    @Enumerated(EnumType.STRING)
    private RoomType roomType;

    private Boolean furnished;

    @Size(max = 500, message = "Amenities cannot exceed 500 characters")
    private String amenities;

    @Size(max = 30, message = "Food preference cannot exceed 30 characters")
    private String foodPreference;

    private Boolean smokingAllowed;

    private Boolean petsAllowed;

    @Size(max = 20, message = "Preferred gender cannot exceed 20 characters")
    private String preferredGender;

    @Min(value = 1, message = "Total capacity must be at least 1")
    private Integer totalCapacity;

    @Min(value = 0, message = "Available slots cannot be negative")
    private Integer availableSlots;


    // ================= OWNER =================

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;


    // ================= MEMBERS =================

    @OneToMany(mappedBy = "room")
    private List<User> members;
}