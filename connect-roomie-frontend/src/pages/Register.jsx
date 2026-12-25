import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Avatar,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      // Add user object as JSON
      formData.append(
        "user",
        new Blob(
          [
            JSON.stringify({
              ...form,
              role: "ROLE_USER",
            }),
          ],
          {
            type: "application/json",
          },
        ),
      );

      // Add image if selected
      if (profileImage) {
        formData.append("image", profileImage);
      }

      // Single call
      await registerUser(formData);

      navigate("/login");
    } catch (err) {
      console.error("Response data:", err?.response?.data);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          mt: 5,
          p: 4,
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <Typography variant="h5" gutterBottom textAlign="center">
          Sign Up
        </Typography>

        <form onSubmit={handleSubmit}>
          {/* Profile Image */}
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
            <Avatar src={preview} sx={{ width: 100, height: 100 }} />
          </Box>

          <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
            Upload Profile Image
            <input
              hidden
              accept="image/*"
              type="file"
              onChange={handleImageChange}
            />
          </Button>

          <TextField
            fullWidth
            required
            label="Name"
            name="name"
            margin="normal"
            onChange={handleChange}
          />

          <TextField
            fullWidth
            required
            label="Email"
            name="email"
            type="email"
            margin="normal"
            onChange={handleChange}
          />

          <TextField
            fullWidth
            required
            label="Password"
            name="password"
            type="password"
            margin="normal"
            onChange={handleChange}
          />

          <Button fullWidth variant="contained" sx={{ mt: 2 }} type="submit">
            Register
          </Button>
        </form>

        <Typography sx={{ mt: 2 }} textAlign="center">
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </Typography>
      </Box>
    </Container>
  );
}

export default Register;
