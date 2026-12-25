package com.avi.connect_roomies.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ================= BASIC INFORMATION =================

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 50, message = "Name must be between 2 and 50 characters")
    private String name;

    @Column(unique = true, nullable = false)
    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    private String email;

    @JsonIgnore
    @NotBlank(message = "Password is required")
    @Size(min = 6, max = 100, message = "Password must be between 6 and 100 characters")
    private String password;


    // ================= BASIC PREFERENCES =================

    @Size(max = 50, message = "City name cannot exceed 50 characters")
    private String city;

    @PositiveOrZero(message = "Budget cannot be negative")
    private Integer budget;

    @Min(value = 18, message = "Age must be at least 18")
    @Max(value = 50, message = "Age must be less than or equal to 100")
    private Integer age;

    @Size(max = 20, message = "Gender cannot exceed 20 characters")
    private String gender;

    @Size(max = 20, message = "Gender preference cannot exceed 20 characters")
    private String genderPreference;


    // ================= LIFESTYLE =================

    private Boolean smoking;

    private Boolean pets;

    private Boolean drinking;

    @Size(max = 30, message = "Food preference cannot exceed 30 characters")
    private String foodPreference;

    @Min(value = 1, message = "Cleanliness level must be between 1 and 5")
    @Max(value = 5, message = "Cleanliness level must be between 1 and 5")
    private Integer cleanlinessLevel;

    @Size(max = 50, message = "Occupation cannot exceed 50 characters")
    private String occupation;


    // ================= ROOM PREFERENCES =================

    @Enumerated(EnumType.STRING)
    private RoomType preferredRoomType;

    private Boolean preferredFurnished;


    // ================= PROFILE =================

    @Size(max = 500, message = "Bio cannot exceed 500 characters")
    private String bio;

    private String profileImageUrl;


    // ================= SYSTEM =================

    @Column(nullable = false)
    @NotBlank(message = "Role is required")
    private String role;


    // ================= ROOM =================

    @ManyToOne
    @JoinColumn(name = "room_id")
    private Room room;


    // ================= JOIN DATE =================

    private LocalDateTime joinedAt;
}