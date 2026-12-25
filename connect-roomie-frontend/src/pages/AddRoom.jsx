import { useState } from "react";

import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  MenuItem,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { createRoom } from "../services/roomService";

function AddRoom() {
  const navigate = useNavigate();

  // ================= FORM STATE =================

  const [form, setForm] = useState({
    title: "",
    description: "",
    rent: "",
    location: "",
    roomType: "",
    available: true,
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "available"
          ? value === "true"
          : name === "rent"
            ? value === ""
              ? ""
              : Number(value)
            : value,
    }));
  };

  // ================= IMAGE SELECT =================

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImageFile(file);
    }
  };

  // ================= SUBMIT =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Extra frontend validation
    if (!form.roomType) {
      alert("Please select a room type");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      // ================= ROOM JSON =================

      formData.append(
        "room",
        new Blob([JSON.stringify(form)], {
          type: "application/json",
        }),
      );

      // ================= IMAGE =================

      if (imageFile) {
        formData.append("image", imageFile);
      }

      // ================= API CALL =================

      await createRoom(formData);

      alert("Room created successfully");

      navigate("/");
    } catch (err) {
      console.error(err?.response?.data);

      const errorMessage =
        err?.response?.data?.message || "Error creating room";

      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // ================= UI =================

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          mt: 5,
          mb: 5,
          p: 4,
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <Typography variant="h5" gutterBottom textAlign="center">
          Add Room
        </Typography>

        <form onSubmit={handleSubmit}>
          {/* ================= TITLE ================= */}

          <TextField
            fullWidth
            label="Title"
            name="title"
            margin="normal"
            value={form.title}
            onChange={handleChange}
            required
          />

          {/* ================= DESCRIPTION ================= */}

          <TextField
            fullWidth
            label="Description"
            name="description"
            margin="normal"
            multiline
            rows={3}
            value={form.description}
            onChange={handleChange}
            required
          />

          {/* ================= RENT ================= */}

          <TextField
            fullWidth
            label="Monthly Rent"
            name="rent"
            type="number"
            margin="normal"
            value={form.rent}
            onChange={handleChange}
            inputProps={{ min: 1 }}
            required
          />

          {/* ================= LOCATION ================= */}

          <TextField
            fullWidth
            label="Location"
            name="location"
            margin="normal"
            value={form.location}
            onChange={handleChange}
            required
          />

          {/* ================= ROOM TYPE ================= */}

          <TextField
            select
            fullWidth
            label="Room Type"
            name="roomType"
            margin="normal"
            value={form.roomType}
            onChange={handleChange}
            required
          >
            <MenuItem value="SINGLE">Single</MenuItem>

            <MenuItem value="DOUBLE">Double</MenuItem>

            <MenuItem value="TRIPLE">Triple</MenuItem>
          </TextField>

          {/* ================= AVAILABILITY ================= */}

          <TextField
            select
            fullWidth
            label="Availability"
            name="available"
            margin="normal"
            value={String(form.available)}
            onChange={handleChange}
          >
            <MenuItem value="true">Available</MenuItem>

            <MenuItem value="false">Not Available</MenuItem>
          </TextField>

          {/* ================= IMAGE ================= */}

          <Button variant="outlined" component="label" fullWidth sx={{ mt: 2 }}>
            Upload Room Image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />
          </Button>

          {imageFile && (
            <Typography variant="body2" sx={{ mt: 1 }}>
              Selected: {imageFile.name}
            </Typography>
          )}

          {/* ================= SUBMIT ================= */}

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2 }}
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Room"}
          </Button>
        </form>
      </Box>
    </Container>
  );
}

export default AddRoom;
