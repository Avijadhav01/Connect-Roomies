import {
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  Chip,
  Box,
  CardMedia
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80";

function RoomCard({ room }) {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        width: 260,
        height: 360,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: 3,
        borderRadius: 2,
        overflow: "hidden"
      }}
    >
      {/* ================= IMAGE ================= */}
      <CardMedia
        component="img"
        image={room.imageUrl || DEFAULT_IMAGE}
        alt="room image"
        sx={{
          height: 140,
          width: "100%",
          objectFit: "cover"
        }}
      />

      {/* ================= CONTENT ================= */}
      <CardContent sx={{ flexGrow: 1 }}>

        {/* Title */}
        <Typography variant="h6" gutterBottom noWrap>
          {room.title}
        </Typography>

        {/* Location */}
        <Typography variant="body2" color="text.secondary" noWrap>
          📍 {room.location}
        </Typography>

        {/* Rent */}
        <Typography variant="h6" sx={{ mt: 1 }}>
          ₹ {room.rent} / month
        </Typography>

        {/* Availability */}
        <Box sx={{ mt: 2 }}>
          <Chip
            label={room.available ? "Available" : "Not Available"}
            color={room.available ? "success" : "error"}
            size="small"
          />
        </Box>

      </CardContent>

      {/* ================= ACTION ================= */}
      <CardActions sx={{ justifyContent: "center", pb: 2 }}>
        <Button
          size="small"
          variant="contained"
          onClick={() => navigate(`/room-details/${room?.id}`)}
        >
          View Details
        </Button>
      </CardActions>
    </Card>
  );
}

export default RoomCard;