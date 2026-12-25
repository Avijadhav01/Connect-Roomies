import { useEffect, useState } from "react";

import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  MenuItem,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { getMyProfile, updateMyProfile } from "../services/userService";

import Loader from "../components/Loader";

function EditProfile() {
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);

  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState("");

  // ================= FETCH PROFILE =================

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getMyProfile();

        setForm(data);
        setPreview(data.profileImageUrl || "");
      } catch (err) {
        console.error(err?.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    const booleanFields = ["smoking", "pets", "drinking", "preferredFurnished"];

    const integerFields = ["budget", "age", "cleanlinessLevel"];

    let convertedValue = value;

    if (booleanFields.includes(name)) {
      convertedValue = value === "true";
    } else if (integerFields.includes(name)) {
      convertedValue = value === "" ? null : Number(value);
    }

    setForm({
      ...form,
      [name]: convertedValue,
    });
  };

  // ================= HANDLE IMAGE =================

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // ================= SUBMIT =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      // Add user object as JSON
      formData.append("user", JSON.stringify(form));

      // Add image if selected
      if (profileImage) {
        formData.append("image", profileImage);
      }

      await updateMyProfile(formData);

      alert("Profile updated successfully");

      navigate("/profile");
    } catch (err) {
      console.error(err?.response?.data);

      alert(err?.response?.data?.message || "Update failed");
    }
  };

  // ================= LOADING =================

  if (loading || !form) {
    return <Loader />;
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Update Profile
          </Typography>

          {/* ================= PROFILE IMAGE ================= */}

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <Avatar src={preview} sx={{ width: 100, height: 100 }} />
          </Box>

          <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
            Change Profile Image
            <input
              hidden
              accept="image/*"
              type="file"
              onChange={handleImageChange}
            />
          </Button>

          <form onSubmit={handleSubmit}>
            {/* ================= BASIC INFORMATION ================= */}

            <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
              Basic Information
            </Typography>

            {/* NAME */}

            <TextField
              fullWidth
              label="Name"
              name="name"
              margin="normal"
              value={form.name || ""}
              onChange={handleChange}
            />

            {/* AGE */}

            <TextField
              fullWidth
              label="Age"
              name="age"
              type="number"
              margin="normal"
              value={form.age ?? ""}
              onChange={handleChange}
            />

            {/* CITY */}

            <TextField
              fullWidth
              label="City"
              name="city"
              margin="normal"
              value={form.city || ""}
              onChange={handleChange}
            />

            {/* BUDGET */}

            <TextField
              fullWidth
              label="Monthly Budget"
              name="budget"
              type="number"
              margin="normal"
              value={form.budget ?? ""}
              onChange={handleChange}
            />

            {/* GENDER */}

            <TextField
              select
              fullWidth
              label="Gender"
              name="gender"
              margin="normal"
              value={form.gender || ""}
              onChange={handleChange}
            >
              <MenuItem value="MALE">Male</MenuItem>

              <MenuItem value="FEMALE">Female</MenuItem>
            </TextField>

            {/* GENDER PREFERENCE */}

            <TextField
              select
              fullWidth
              label="Gender Preference"
              name="genderPreference"
              margin="normal"
              value={form.genderPreference || ""}
              onChange={handleChange}
            >
              <MenuItem value="MALE">Male</MenuItem>

              <MenuItem value="FEMALE">Female</MenuItem>

              <MenuItem value="ANY">Any</MenuItem>
            </TextField>

            {/* ================= LIFESTYLE ================= */}

            <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
              Lifestyle Preferences
            </Typography>

            {/* SMOKING */}

            <TextField
              select
              fullWidth
              label="Smoking"
              name="smoking"
              margin="normal"
              value={form.smoking?.toString() || ""}
              onChange={handleChange}
            >
              <MenuItem value="true">Yes</MenuItem>

              <MenuItem value="false">No</MenuItem>
            </TextField>

            {/* PETS */}

            <TextField
              select
              fullWidth
              label="Pets"
              name="pets"
              margin="normal"
              value={form.pets?.toString() || ""}
              onChange={handleChange}
            >
              <MenuItem value="true">Yes</MenuItem>

              <MenuItem value="false">No</MenuItem>
            </TextField>

            {/* DRINKING */}

            <TextField
              select
              fullWidth
              label="Drinking"
              name="drinking"
              margin="normal"
              value={form.drinking?.toString() || ""}
              onChange={handleChange}
            >
              <MenuItem value="true">Yes</MenuItem>

              <MenuItem value="false">No</MenuItem>
            </TextField>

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

            {/* SLEEP SCHEDULE

            <TextField
              select
              fullWidth
              label="Sleep Schedule"
              name="sleepSchedule"
              margin="normal"
              value={form.sleepSchedule || ""}
              onChange={handleChange}
            >
              <MenuItem value="EARLY_BIRD">Early Bird</MenuItem>

              <MenuItem value="NIGHT_OWL">Night Owl</MenuItem>

              <MenuItem value="FLEXIBLE">Flexible</MenuItem>
            </TextField> */}

            {/* CLEANLINESS */}

            <TextField
              select
              fullWidth
              label="Cleanliness Level"
              name="cleanlinessLevel"
              margin="normal"
              value={form.cleanlinessLevel ?? ""}
              onChange={handleChange}
            >
              <MenuItem value={1}>1 - Relaxed</MenuItem>

              <MenuItem value={2}>2</MenuItem>

              <MenuItem value={3}>3 - Average</MenuItem>

              <MenuItem value={4}>4</MenuItem>

              <MenuItem value={5}>5 - Very Clean</MenuItem>
            </TextField>

            {/* OCCUPATION */}

            <TextField
              fullWidth
              label="Occupation"
              name="occupation"
              margin="normal"
              value={form.occupation || ""}
              onChange={handleChange}
              placeholder="e.g. Student"
            />

            {/* ================= ROOM PREFERENCES ================= */}

            <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
              Room Preferences
            </Typography>

            {/* PREFERRED ROOM TYPE */}

            <TextField
              select
              fullWidth
              label="Preferred Room Type"
              name="preferredRoomType"
              margin="normal"
              value={form.preferredRoomType || ""}
              onChange={handleChange}
            >
              <MenuItem value="SINGLE">Single</MenuItem>

              <MenuItem value="DOUBLE">Double</MenuItem>

              <MenuItem value="TRIPLE">Triple</MenuItem>
            </TextField>

            {/* PREFERRED FURNISHED */}

            <TextField
              select
              fullWidth
              label="Preferred Furnished"
              name="preferredFurnished"
              margin="normal"
              value={form.preferredFurnished?.toString() || ""}
              onChange={handleChange}
            >
              <MenuItem value="true">Yes</MenuItem>

              <MenuItem value="false">No</MenuItem>
            </TextField>

            {/* ================= BIO ================= */}

            <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
              About You
            </Typography>

            <TextField
              fullWidth
              label="Bio"
              name="bio"
              margin="normal"
              multiline
              rows={3}
              value={form.bio || ""}
              onChange={handleChange}
              placeholder="Tell us something about yourself..."
            />

            {/* ================= BUTTONS ================= */}

            <Button fullWidth variant="contained" sx={{ mt: 3 }} type="submit">
              Save Changes
            </Button>

            <Button
              fullWidth
              sx={{ mt: 1 }}
              onClick={() => navigate("/profile")}
            >
              Cancel
            </Button>
          </form>
        </CardContent>
      </Card>
    </Container>
  );
}

export default EditProfile;
