package com.avi.connect_roomies.repository;

import com.avi.connect_roomies.model.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public interface RoomRepository extends JpaRepository<Room, Long> {

    //✅ Meaning of JpaRepository<Room, Long>
    //Room → Entity Type 👉 “I want to perform database operations on the Room table”
    //Long → Primary Key Type 👉 “The ID (primary key) of Room is of type Long”

    // 🔍 Find by location
    List<Room> findByLocationIgnoreCase(String location);

    // 💰 Find by rent range
    List<Room> findByRentBetween(int minRent, int maxRent);

    // ✅ Find by availability
    List<Room> findByAvailable(boolean available);

    List<Room> findByOwnerId(Long ownerId);

    List<Room> findByLocationIgnoreCaseAndRentBetweenAndAvailable(
            String location,
            int minRent,
            int maxRent,
            boolean available
    );

    @Query("""
    SELECT COUNT(r) > 0 FROM Room r
    JOIN r.members m1
    JOIN r.members m2
    WHERE m1.id = :user1 AND m2.id = :user2
""")
    boolean areUsersInSameRoom(Long user1, Long user2);
}
