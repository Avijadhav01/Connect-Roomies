import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  Divider,
  CardMedia,
  IconButton,
  Tooltip,
  Stack,
} from "@mui/material";

import LocationOnIcon from "@mui/icons-material/LocationOn";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import ChairIcon from "@mui/icons-material/Chair";
import PeopleIcon from "@mui/icons-material/People";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddHomeIcon from "@mui/icons-material/AddHome";
import RestaurantIcon from "@mui/icons-material/Restaurant";

import { useNavigate } from "react-router-dom";

import { getMyRooms } from "../services/userService";
import { deleteRoom } from "../services/roomService";

import Loader from "../components/Loader";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80";

function OwnerRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();

  // ================= FETCH OWNER ROOMS =================

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const data = await getMyRooms();
        setRooms(data);
      } catch (err) {
        console.error(err?.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  // ================= DELETE ROOM =================

  const handleDeleteRoom = async (roomId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this room?\n\nThis action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      setDeletingId(roomId);

      await deleteRoom(roomId);

      setRooms((prevRooms) => prevRooms.filter((room) => room.id !== roomId));

      alert("Room deleted successfully");
    } catch (err) {
      console.error(err?.response?.data);

      alert(
        err?.response?.data?.message ||
          "Failed to delete room. Please try again.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  // ================= LOADING =================

  if (loading) return <Loader />;

  return (
    <Container
      maxWidth="md"
      sx={{
        mt: { xs: 3, sm: 4 },
        mb: 5,
      }}
    >
      {/* ================= HEADER ================= */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ letterSpacing: "-0.3px" }}
          >
            🏠 My Rooms
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Manage your room listings.
          </Typography>
        </Box>

        <Button
          variant="contained"
          size="small"
          startIcon={<AddHomeIcon />}
          onClick={() => navigate("/add-room")}
          sx={{
            borderRadius: 2,
            px: 2,
            textTransform: "none",
            fontWeight: 600,
          }}
        >
          Add Room
        </Button>
      </Box>

      {/* ================= ROOM COUNT ================= */}

      {rooms.length > 0 && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
            px: 1.5,
            py: 1,
            borderRadius: 2,
            backgroundColor: "#f8fafc",
            border: "1px solid #e5e7eb",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Your Listings
          </Typography>

          <Chip
            label={`${rooms.length} ${rooms.length === 1 ? "Room" : "Rooms"}`}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Box>
      )}

      {/* ================= EMPTY STATE ================= */}

      {rooms.length === 0 ? (
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: 1,
            textAlign: "center",
            p: { xs: 3, sm: 4 },
          }}
        >
          <AddHomeIcon
            sx={{
              fontSize: 50,
              color: "text.secondary",
              mb: 1,
            }}
          />

          <Typography variant="h6" fontWeight={700}>
            No rooms listed yet
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 1,
              maxWidth: 450,
              mx: "auto",
            }}
          >
            Create your first room listing and start connecting with potential
            roommates.
          </Typography>

          <Button
            sx={{
              mt: 2.5,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
            }}
            size="small"
            variant="contained"
            startIcon={<AddHomeIcon />}
            onClick={() => navigate("/add-room")}
          >
            Add Your First Room
          </Button>
        </Card>
      ) : (
        /* ================= ROOMS ================= */

        <Stack spacing={1.5}>
          {rooms.map((room) => {
            const isDeleting = deletingId === room.id;

            const amenities = room.amenities
              ? room.amenities
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean)
              : [];

            return (
              <Card
                key={room.id}
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                  transition: "all 0.2s ease",

                  "&:hover": {
                    boxShadow: "0 5px 16px rgba(0,0,0,0.10)",
                    transform: "translateY(-1px)",
                  },
                }}
              >
                {/* ================= MAIN ROOM SECTION ================= */}

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                  }}
                >
                  {/* IMAGE */}

                  <Box
                    sx={{
                      width: { xs: "100%", sm: 160 },
                      height: { xs: 145, sm: 120 },
                      flexShrink: 0,
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={room.imageUrl || DEFAULT_IMAGE}
                      alt={room.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>

                  {/* ROOM INFO */}

                  <CardContent
                    sx={{
                      flex: 1,
                      p: { xs: 1.5, sm: 2 },
                      "&:last-child": {
                        pb: { xs: 1.5, sm: 2 },
                      },
                    }}
                  >
                    {/* TITLE + STATUS */}

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 1,
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          variant="subtitle1"
                          fontWeight={700}
                          noWrap
                          sx={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {room.title}
                        </Typography>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.3,
                            mt: 0.2,
                          }}
                        >
                          <LocationOnIcon
                            sx={{
                              fontSize: 15,
                              color: "text.secondary",
                            }}
                          />

                          <Typography
                            variant="caption"
                            color="text.secondary"
                            noWrap
                          >
                            {room.location}
                          </Typography>
                        </Box>
                      </Box>

                      <Chip
                        label={room.available ? "Available" : "Unavailable"}
                        color={room.available ? "success" : "default"}
                        size="small"
                        sx={{
                          height: 24,
                          fontSize: "0.7rem",
                          flexShrink: 0,
                        }}
                      />
                    </Box>

                    {/* RENT */}

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 0.5,
                        mt: 1,
                      }}
                    >
                      <Typography variant="h6" color="primary" fontWeight={700}>
                        ₹{room.rent}
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        / month
                      </Typography>
                    </Box>

                    {/* ROOM DETAILS */}

                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 0.6,
                        mt: 1,
                      }}
                    >
                      {room.roomType && (
                        <Chip
                          icon={<MeetingRoomIcon />}
                          label={room.roomType}
                          size="small"
                          variant="outlined"
                          sx={{
                            height: 25,
                            fontSize: "0.7rem",
                          }}
                        />
                      )}

                      {room.furnished !== null &&
                        room.furnished !== undefined && (
                          <Chip
                            icon={<ChairIcon />}
                            label={room.furnished ? "Furnished" : "Unfurnished"}
                            size="small"
                            variant="outlined"
                            sx={{
                              height: 25,
                              fontSize: "0.7rem",
                            }}
                          />
                        )}

                      {room.totalCapacity && (
                        <Chip
                          icon={<PeopleIcon />}
                          label={`${room.totalCapacity} Capacity`}
                          size="small"
                          variant="outlined"
                          sx={{
                            height: 25,
                            fontSize: "0.7rem",
                          }}
                        />
                      )}

                      {room.availableSlots !== null &&
                        room.availableSlots !== undefined && (
                          <Chip
                            label={`${room.availableSlots} Slot${
                              room.availableSlots !== 1 ? "s" : ""
                            }`}
                            size="small"
                            variant="outlined"
                            sx={{
                              height: 25,
                              fontSize: "0.7rem",
                            }}
                          />
                        )}
                    </Box>
                  </CardContent>
                </Box>

                <Divider />

                {/* ================= COMPACT BOTTOM SECTION ================= */}

                <Box
                  sx={{
                    px: { xs: 1.5, sm: 2 },
                    py: 1.2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1.5,
                    flexWrap: "wrap",
                  }}
                >
                  {/* OWNER */}

                  <Box display="flex" alignItems="center" gap={1} minWidth={0}>
                    <Avatar
                      src={room.ownerProfileImageUrl || ""}
                      sx={{
                        width: 30,
                        height: 30,
                        fontSize: 13,
                      }}
                    >
                      {!room.ownerProfileImageUrl && room.ownerName?.charAt(0)}
                    </Avatar>

                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block"
                        lineHeight={1}
                      >
                        Owner
                      </Typography>

                      <Typography variant="body2" fontWeight={600} noWrap>
                        {room.ownerName}
                      </Typography>
                    </Box>
                  </Box>

                  {/* FOOD */}

                  {room.foodPreference && (
                    <Chip
                      icon={<RestaurantIcon />}
                      label={room.foodPreference}
                      size="small"
                      variant="outlined"
                      sx={{
                        height: 27,
                        fontSize: "0.7rem",
                      }}
                    />
                  )}

                  {/* AMENITIES */}

                  {amenities.length > 0 && (
                    <Box
                      sx={{
                        display: "flex",
                        gap: 0.5,
                        flexWrap: "wrap",
                        flex: 1,
                        minWidth: 150,
                      }}
                    >
                      {amenities.slice(0, 3).map((amenity, index) => (
                        <Chip
                          key={index}
                          label={amenity}
                          size="small"
                          sx={{
                            height: 25,
                            fontSize: "0.68rem",
                          }}
                        />
                      ))}

                      {amenities.length > 3 && (
                        <Chip
                          label={`+${amenities.length - 3}`}
                          size="small"
                          variant="outlined"
                          sx={{
                            height: 25,
                            fontSize: "0.68rem",
                          }}
                        />
                      )}
                    </Box>
                  )}

                  {/* ACTIONS */}

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      ml: "auto",
                    }}
                  >
                    <Tooltip title="View room">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => navigate(`/room-details/${room.id}`)}
                        disabled={isDeleting}
                        sx={{
                          border: "1px solid",
                          borderColor: "primary.light",
                          borderRadius: 1.5,
                        }}
                      >
                        <VisibilityIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Edit room">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => navigate(`/edit-room/${room.id}`)}
                        disabled={isDeleting}
                        sx={{
                          border: "1px solid",
                          borderColor: "primary.light",
                          borderRadius: 1.5,
                        }}
                      >
                        <EditIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete room">
                      <span>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDeleteRoom(room.id)}
                          disabled={isDeleting}
                          sx={{
                            border: "1px solid",
                            borderColor: "error.light",
                            borderRadius: 1.5,
                          }}
                        >
                          <DeleteIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </span>
                    </Tooltip>
                  </Box>
                </Box>
              </Card>
            );
          })}
        </Stack>
      )}
    </Container>
  );
}

export default OwnerRooms;
