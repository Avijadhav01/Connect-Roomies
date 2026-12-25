import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  MenuItem,
  Card,
  CardContent,
} from "@mui/material";

import { useParams, useNavigate } from "react-router-dom";
import { getRoomById, updateRoom } from "../services/roomService";
import Loader from "../components/Loader";
import { useEffect, useState } from "react";

function EditRoom() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);

  const loggedInUserId = Number(localStorage.getItem("userId"));

  // ================= FETCH ROOM =================

  useEffect(() => {
    getRoomById(id)
      .then((res) => {
        const room = res.data;

        // Ownership check
        if (room.ownerId !== loggedInUserId) {
          alert("You are not allowed to edit this room");
          navigate("/");
          return;
        }

        setForm(room);
      })
      .catch((err) => {
        console.error(err?.response?.data);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id, loggedInUserId, navigate]);

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    const booleanFields = [
      "available",
      "furnished",
      "smokingAllowed",
      "petsAllowed",
    ];

    const integerFields = ["rent", "totalCapacity", "availableSlots"];

    let convertedValue = value;

    if (booleanFields.includes(name)) {
      convertedValue = value === "true";
    } else if (integerFields.includes(name)) {
      convertedValue = value === "" ? "" : Number(value);
    }

    setForm({
      ...form,
      [name]: convertedValue,
    });
  };

  // ================= SUBMIT =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateRoom(id, form);

      alert("Room updated successfully");

      navigate(`/room-details/${id}`);
    } catch (err) {
      console.error(err?.response?.data);

      alert(err?.response?.data?.message || "Failed to update room");
    }
  };

  // ================= LOADING =================

  if (loading || !form) {
    return <Loader />;
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Card
        sx={{
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Edit Room
          </Typography>

          <form onSubmit={handleSubmit}>
            {/* ================= BASIC DETAILS ================= */}

            <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
              Basic Details
            </Typography>

            {/* TITLE */}

            <TextField
              fullWidth
              label="Title"
              name="title"
              margin="normal"
              value={form.title || ""}
              onChange={handleChange}
            />

            {/* DESCRIPTION */}

            <TextField
              fullWidth
              label="Description"
              name="description"
              margin="normal"
              multiline
              rows={3}
              value={form.description || ""}
              onChange={handleChange}
            />

            {/* RENT */}

            <TextField
              fullWidth
              label="Monthly Rent"
              name="rent"
              type="number"
              margin="normal"
              value={form.rent ?? ""}
              onChange={handleChange}
            />

            {/* LOCATION */}

            <TextField
              fullWidth
              label="Location"
              name="location"
              margin="normal"
              value={form.location || ""}
              onChange={handleChange}
            />

            {/* AVAILABILITY */}

            <TextField
              select
              fullWidth
              label="Availability"
              name="available"
              margin="normal"
              value={form.available?.toString() || ""}
              onChange={handleChange}
            >
              <MenuItem value="true">Available</MenuItem>

              <MenuItem value="false">Not Available</MenuItem>
            </TextField>

            {/* ================= ROOM DETAILS ================= */}

            <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
              Room Details
            </Typography>

            {/* ROOM TYPE */}

            <TextField
              select
              fullWidth
              label="Room Type"
              name="roomType"
              margin="normal"
              value={form.roomType || ""}
              onChange={handleChange}
            >
              <MenuItem value="SINGLE">Single</MenuItem>

              <MenuItem value="DOUBLE">Double</MenuItem>

              <MenuItem value="TRIPLE">Triple</MenuItem>
            </TextField>

            {/* FURNISHED */}

            <TextField
              select
              fullWidth
              label="Furnished"
              name="furnished"
              margin="normal"
              value={form.furnished?.toString() || ""}
              onChange={handleChange}
            >
              <MenuItem value="true">Yes</MenuItem>

              <MenuItem value="false">No</MenuItem>
            </TextField>

            {/* AMENITIES */}

            <TextField
              fullWidth
              label="Amenities"
              name="amenities"
              margin="normal"
              multiline
              rows={2}
              value={form.amenities || ""}
              onChange={handleChange}
              placeholder="WiFi, Parking, AC, Washing Machine"
            />

            {/* FOOD PREFERENCE */}

            <TextField
              select
              fullWidth
              label="Food Preference"
              name="foodPreference"
              margin="normal"
              value={form.foodPreference || ""}
              onChange={handleChange}
            >
              <MenuItem value="VEGETARIAN">Vegetarian</MenuItem>

              <MenuItem value="NON_VEGETARIAN">Non-Vegetarian</MenuItem>

              <MenuItem value="VEGAN">Vegan</MenuItem>

              <MenuItem value="ANY">Any</MenuItem>
            </TextField>

            {/* ================= LIFESTYLE RULES ================= */}

            <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
              Lifestyle Preferences
            </Typography>

            {/* SMOKING */}

            <TextField
              select
              fullWidth
              label="Smoking Allowed"
              name="smokingAllowed"
              margin="normal"
              value={form.smokingAllowed?.toString() || ""}
              onChange={handleChange}
            >
              <MenuItem value="true">Yes</MenuItem>

              <MenuItem value="false">No</MenuItem>
            </TextField>

            {/* PETS */}

            <TextField
              select
              fullWidth
              label="Pets Allowed"
              name="petsAllowed"
              margin="normal"
              value={form.petsAllowed?.toString() || ""}
              onChange={handleChange}
            >
              <MenuItem value="true">Yes</MenuItem>

              <MenuItem value="false">No</MenuItem>
            </TextField>

            {/* PREFERRED GENDER */}

            <TextField
              select
              fullWidth
              label="Preferred Gender"
              name="preferredGender"
              margin="normal"
              value={form.preferredGender || ""}
              onChange={handleChange}
            >
              <MenuItem value="MALE">Male</MenuItem>

              <MenuItem value="FEMALE">Female</MenuItem>

              <MenuItem value="ANY">Any</MenuItem>
            </TextField>

            {/* ================= CAPACITY ================= */}

            <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
              Capacity
            </Typography>

            {/* TOTAL CAPACITY */}

            <TextField
              fullWidth
              label="Total Capacity"
              name="totalCapacity"
              type="number"
              margin="normal"
              inputProps={{ min: 1 }}
              value={form.totalCapacity ?? ""}
              onChange={handleChange}
            />

            {/* AVAILABLE SLOTS */}

            <TextField
              fullWidth
              label="Available Slots"
              name="availableSlots"
              type="number"
              margin="normal"
              inputProps={{ min: 0 }}
              value={form.availableSlots ?? ""}
              onChange={handleChange}
            />

            {/* ================= BUTTONS ================= */}

            <Button fullWidth variant="contained" sx={{ mt: 3 }} type="submit">
              Update Room
            </Button>

            <Button
              fullWidth
              sx={{ mt: 1 }}
              onClick={() => navigate(`/room-details/${id}`)}
            >
              Cancel
            </Button>
          </form>
        </CardContent>
      </Card>
    </Container>
  );
}

export default EditRoom;
