import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Box,
  CircularProgress,
  Button
} from "@mui/material";

import { useNavigate } from "react-router-dom";

// ⭐ FAVORITE SERVICE
import {
  getFavorites,
  toggleFavorite
} from "../services/favoriteService";

function FavoriteRooms() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ================= FETCH FAVORITES =================
  const fetchFavorites = async () => {
    try {
      const res = await getFavorites();
      setFavorites(res.data);
      // console.log(res.data);
    } catch (err) {
      console.error(err?.response?.data)
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  // ================= REMOVE FAVORITE =================
  const handleRemoveFavorite = async (roomId) => {
    try {
      await toggleFavorite(roomId);

      setFavorites((prev) =>
        prev.filter((room) => room.roomId !== roomId)
      );
    } catch (err) {
      console.error(err?.response?.data)
    }
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // ================= EMPTY STATE =================
  if (favorites.length === 0) {
    return (
      <Box
        sx={{
          height: "80vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center"
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          ❤️ No Favorites Yet
        </Typography>

        <Typography color="text.secondary" mt={1}>
          Start exploring rooms and save your favorites
        </Typography>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={() => navigate("/")}
        >
          Explore Rooms
        </Button>
      </Box>
    );
  }

  // ================= MAIN UI =================
  return (
    <Container sx={{ mt: 4 }}>

      <Typography variant="h5" fontWeight="bold" gutterBottom>
        ❤️ Your Favorite Rooms
      </Typography>

      <Grid container spacing={3}>

        {favorites.map((room) => (
          <Grid item xs={12} sm={6} md={4} key={room.roomId}>

            <Card
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.03)",
                  boxShadow: 6
                }
              }}
            >

              {/* IMAGE */}
              <CardMedia
                component="img"
                image={
                  room.imageUrl ||
                  "https://source.unsplash.com/featured/?room"
                }
                alt="room"
                sx={{
                  width: "100%",
                  height: 200,
                  objectFit: "cover"
                }}
              />

              {/* DETAILS */}
              <CardContent>

                <Typography variant="h6" fontWeight="bold">
                  {room.title}
                </Typography>

                <Typography color="text.secondary" fontSize={14}>
                  📍 {room.location}
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    fontWeight: "bold",
                    color: "#1976d2"
                  }}
                >
                  ₹{room.rent} / month
                </Typography>

                {/* DATE */}
                <Typography variant="caption" display="block" mt={1}>
                  Added on:{" "}
                  {room.createdAt
                    ? new Date(room.createdAt).toLocaleDateString()
                    : "N/A"}
                </Typography>

                {/* ACTIONS */}
                <Box mt={2} display="flex" gap={1}>

                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() =>
                      navigate(`/room-details/${room.roomId}`)
                    }
                  >
                    View
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    fullWidth
                    onClick={() =>
                      handleRemoveFavorite(room.roomId)
                    }
                  >
                    Remove
                  </Button>

                </Box>

              </CardContent>

            </Card>

          </Grid>
        ))}

      </Grid>

    </Container>
  );
}

export default FavoriteRooms;