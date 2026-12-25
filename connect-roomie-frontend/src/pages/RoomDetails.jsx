import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Chip,
  Divider,
  Avatar,
  CardMedia,
  IconButton,
  Grid,
  Paper,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import ChairIcon from "@mui/icons-material/Chair";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import SmokingRoomsIcon from "@mui/icons-material/SmokingRooms";
import PetsIcon from "@mui/icons-material/Pets";
import PeopleIcon from "@mui/icons-material/People";
import HomeIcon from "@mui/icons-material/Home";
import WifiIcon from "@mui/icons-material/Wifi";

import { useParams, useNavigate } from "react-router-dom";

import {
  getRoomById,
  deleteRoom,
  getRoomMembers,
  removeUserFromRoom,
} from "../services/roomService";

import {
  sendRoomRequest,
  getRoomRequestStatus,
} from "../services/roomRequestService";

import { checkFavorite, toggleFavorite } from "../services/favoriteService";

import { getMyProfile } from "../services/userService";

import Loader from "../components/Loader";

const DEFAULT_IMAGE =
  "https://tse2.mm.bing.net/th/id/OIP.hg-sCXuOn5LTZKW1o3pSwAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3";

function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const roomId = Number(id);
  const loggedInUserId = Number(localStorage.getItem("userId"));

  const [room, setRoom] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [requestStatus, setRequestStatus] = useState("NONE");
  const [isFavorite, setIsFavorite] = useState(false);

  // ================= ROOM =================

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await getRoomById(id);

        setRoom(res.data);
      } catch (err) {
        console.error(err?.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, [id]);

  // ================= MEMBERS =================

  useEffect(() => {
    getRoomMembers(id)
      .then((res) => setMembers(res.data))
      .catch((err) => console.error(err?.response?.data));
  }, [id]);

  // ================= USER =================

  useEffect(() => {
    getMyProfile()
      .then((data) => setUser(data))
      .catch((err) => console.error(err?.response?.data));
  }, []);

  // ================= REQUEST STATUS =================

  useEffect(() => {
    getRoomRequestStatus(id)
      .then((status) => setRequestStatus(status))
      .catch(() => setRequestStatus("NONE"));
  }, [id]);

  // ================= FAVORITE =================

  useEffect(() => {
    checkFavorite(id)
      .then((res) => setIsFavorite(res.data))
      .catch(() => setIsFavorite(false));
  }, [id]);

  // ================= TOGGLE FAVORITE =================

  const handleToggleFavorite = async () => {
    try {
      const res = await toggleFavorite(id);

      setIsFavorite(res.data);
    } catch (err) {
      console.error(err?.response?.data);
    }
  };

  // ================= JOIN REQUEST =================

  const handleRequestJoin = async () => {
    try {
      await sendRoomRequest(id);

      setRequestStatus("PENDING");
    } catch (err) {
      alert(err?.response?.data?.message || "Request failed");
    }
  };

  // ================= DELETE ROOM =================

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this room?")) {
      return;
    }

    try {
      await deleteRoom(id);

      navigate("/");
    } catch (err) {
      console.error(err?.response?.data);
    }
  };

  // ================= REMOVE MEMBER =================

  const handleRemoveMember = async (userId) => {
    if (!window.confirm("Remove this member?")) {
      return;
    }

    try {
      await removeUserFromRoom(id, userId);

      setMembers((prev) => prev.filter((m) => m.id !== userId));
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to remove");
    }
  };

  // ================= LOADING =================

  if (loading || !room) {
    return <Loader />;
  }

  // ================= CONDITIONS =================

  const isOwner = room.ownerId === loggedInUserId;

  const isInThisRoom =
    user?.room?.id === roomId || members.some((m) => m.id === loggedInUserId);

  const isInAnotherRoom = user?.room && user.room.id !== roomId;

  const isPending = requestStatus === "PENDING";

  const isRejected = requestStatus === "REJECTED";

  // ================= AMENITIES =================

  const amenities = room.amenities
    ? room.amenities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  return (
    <Container
      maxWidth="md"
      sx={{
        mt: 5,
        mb: 6,
      }}
    >
      {/* ================================================= */}
      {/* MAIN ROOM CARD */}
      {/* ================================================= */}

      <Card
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          boxShadow: 4,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
          }}
        >
          {/* ================= IMAGE ================= */}

          <Box
            sx={{
              position: "relative",
              width: {
                xs: "100%",
                md: "45%",
              },
              height: {
                xs: 280,
                md: 430,
              },
            }}
          >
            <CardMedia
              component="img"
              image={room.imageUrl || DEFAULT_IMAGE}
              alt={room.title}
              sx={{
                height: "100%",
                width: "100%",
                objectFit: "cover",
              }}
            />

            {/* FAVORITE */}

            {!isOwner && (
              <IconButton
                onClick={handleToggleFavorite}
                sx={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  background: "white",
                  boxShadow: 2,

                  "&:hover": {
                    background: "#f5f5f5",
                  },
                }}
              >
                {isFavorite ? (
                  <FavoriteIcon color="error" />
                ) : (
                  <FavoriteBorderIcon />
                )}
              </IconButton>
            )}
          </Box>

          {/* ================= BASIC DETAILS ================= */}

          <CardContent
            sx={{
              flex: 1,
              p: 3,
            }}
          >
            <Typography variant="h4" fontWeight="bold">
              {room.title}
            </Typography>

            <Box display="flex" alignItems="center" gap={0.5} sx={{ mt: 1 }}>
              <LocationOnIcon fontSize="small" color="action" />

              <Typography color="text.secondary">{room.location}</Typography>
            </Box>

            <Typography
              variant="h5"
              color="primary"
              fontWeight="bold"
              sx={{ mt: 2 }}
            >
              ₹{room.rent}
              <Typography
                component="span"
                variant="body2"
                color="text.secondary"
              >
                {" "}
                / month
              </Typography>
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: "text.secondary",
                lineHeight: 1.7,
              }}
            >
              {room.description}
            </Typography>

            {/* ROOM TYPE */}

            <Box
              sx={{
                mt: 2,
                display: "flex",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              {room.roomType && (
                <Chip
                  icon={<MeetingRoomIcon />}
                  label={room.roomType}
                  color="primary"
                  variant="outlined"
                />
              )}

              {room.furnished !== null && room.furnished !== undefined && (
                <Chip
                  icon={<ChairIcon />}
                  label={room.furnished ? "Furnished" : "Unfurnished"}
                  variant="outlined"
                />
              )}
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* ================= OWNER ================= */}

            <Box display="flex" alignItems="center" gap={2}>
              <Avatar
                src={room.ownerProfileImageUrl || ""}
                alt={room.ownerName}
              >
                {!room.ownerProfileImageUrl && room.ownerName?.charAt(0)}
              </Avatar>

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Room Owner
                </Typography>

                <Typography fontWeight="bold">{room.ownerName}</Typography>
              </Box>
            </Box>

            {/* ================= ACTIONS ================= */}

            <Box
              sx={{
                mt: 3,
                display: "flex",
                gap: 1.5,
                flexWrap: "wrap",
              }}
            >
              {isOwner ? (
                <Button
                  variant="contained"
                  color="error"
                  onClick={handleDelete}
                >
                  Delete Room
                </Button>
              ) : isInThisRoom ? (
                <>
                  <Chip
                    label="You are in this room"
                    color="success"
                    sx={{
                      height: 40,
                    }}
                  />

                  <Button
                    variant="contained"
                    onClick={() =>
                      navigate(`/chat/${room.id}/${room.ownerId}`, {
                        state: {
                          receiverName: room.ownerName,
                          receiverImage: room.ownerProfileImageUrl,
                        },
                      })
                    }
                  >
                    Chat with Owner
                  </Button>
                </>
              ) : isInAnotherRoom ? (
                <Button disabled>Already in another room</Button>
              ) : isPending ? (
                <Chip
                  label="Request Pending"
                  color="warning"
                  sx={{
                    height: 40,
                  }}
                />
              ) : isRejected ? (
                <Button variant="contained" onClick={handleRequestJoin}>
                  Request Again
                </Button>
              ) : (
                <Button variant="contained" onClick={handleRequestJoin}>
                  Request to Join
                </Button>
              )}
            </Box>
          </CardContent>
        </Box>
      </Card>

      {/* ================================================= */}
      {/* ROOM INFORMATION */}
      {/* ================================================= */}

      <Paper
        elevation={2}
        sx={{
          mt: 3,
          p: 3,
          borderRadius: 3,
        }}
      >
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          🏠 Room Information
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Grid container spacing={2}>
          {/* ROOM TYPE */}

          <Grid item xs={12} sm={6}>
            <InfoBox
              icon={<MeetingRoomIcon />}
              label="Room Type"
              value={room.roomType || "Not specified"}
            />
          </Grid>

          {/* FURNISHED */}

          <Grid item xs={12} sm={6}>
            <InfoBox
              icon={<ChairIcon />}
              label="Furnished"
              value={room.furnished ? "Furnished" : "Unfurnished"}
            />
          </Grid>

          {/* FOOD */}

          <Grid item xs={12} sm={6}>
            <InfoBox
              icon={<RestaurantIcon />}
              label="Food Preference"
              value={room.foodPreference || "Not specified"}
            />
          </Grid>

          {/* GENDER */}

          <Grid item xs={12} sm={6}>
            <InfoBox
              icon={<PeopleIcon />}
              label="Preferred Gender"
              value={room.preferredGender || "Any"}
            />
          </Grid>

          {/* SMOKING */}

          <Grid item xs={12} sm={6}>
            <InfoBox
              icon={<SmokingRoomsIcon />}
              label="Smoking"
              value={
                room.smokingAllowed ? "Smoking Allowed" : "Smoking Not Allowed"
              }
            />
          </Grid>

          {/* PETS */}

          <Grid item xs={12} sm={6}>
            <InfoBox
              icon={<PetsIcon />}
              label="Pets"
              value={room.petsAllowed ? "Pets Allowed" : "Pets Not Allowed"}
            />
          </Grid>

          {/* CAPACITY */}

          <Grid item xs={12} sm={6}>
            <InfoBox
              icon={<PeopleIcon />}
              label="Capacity"
              value={
                room.totalCapacity
                  ? `${room.totalCapacity} people`
                  : "Not specified"
              }
            />
          </Grid>

          {/* AVAILABLE SLOTS */}

          <Grid item xs={12} sm={6}>
            <InfoBox
              icon={<HomeIcon />}
              label="Available Slots"
              value={
                room.availableSlots !== null &&
                room.availableSlots !== undefined
                  ? `${room.availableSlots} available`
                  : "Not specified"
              }
            />
          </Grid>
        </Grid>
      </Paper>

      {/* ================================================= */}
      {/* AMENITIES */}
      {/* ================================================= */}

      <Paper
        elevation={2}
        sx={{
          mt: 3,
          p: 3,
          borderRadius: 3,
        }}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <WifiIcon color="primary" />

          <Typography variant="h6" fontWeight="bold">
            Amenities
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {amenities.length === 0 ? (
          <Typography color="text.secondary">
            No amenities specified.
          </Typography>
        ) : (
          <Box
            sx={{
              display: "flex",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {amenities.map((amenity, index) => (
              <Chip
                key={index}
                label={amenity}
                variant="outlined"
                color="primary"
              />
            ))}
          </Box>
        )}
      </Paper>

      {/* ================================================= */}
      {/* MEMBERS */}
      {/* ================================================= */}

      <Paper
        elevation={2}
        sx={{
          mt: 3,
          p: 3,
          borderRadius: 3,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          👥 Members
        </Typography>

        <Divider sx={{ my: 2 }} />

        {members.length === 0 ? (
          <Typography color="text.secondary">No members yet.</Typography>
        ) : (
          members.map((m) => (
            <Box
              key={m.id}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
                p: 2,
                mt: 1,
                background: "#f8fafc",
                border: "1px solid #e5e7eb",
                borderRadius: 2,
              }}
            >
              {/* MEMBER INFO */}

              <Box display="flex" alignItems="center" gap={2}>
                <Avatar src={m.profileImageUrl || ""}>
                  {!m.profileImageUrl && m.name?.charAt(0)}
                </Avatar>

                <Box>
                  <Typography fontWeight="bold">{m.name}</Typography>

                  {m.occupation && (
                    <Typography variant="body2" color="text.secondary">
                      {m.occupation}
                    </Typography>
                  )}
                </Box>
              </Box>

              {/* ACTIONS */}

              <Box
                display="flex"
                gap={1}
                flexWrap="wrap"
                justifyContent="flex-end"
              >
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => navigate(`/user/${m.id}`)}
                >
                  View
                </Button>

                {isOwner && (
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() =>
                      navigate(`/chat/${room.id}/${m.id}`, {
                        state: {
                          receiverName: m.name,
                          receiverImage: m.profileImageUrl,
                        },
                      })
                    }
                  >
                    Chat
                  </Button>
                )}

                {isOwner && (
                  <Button
                    size="small"
                    color="error"
                    variant="contained"
                    onClick={() => handleRemoveMember(m.id)}
                  >
                    Remove
                  </Button>
                )}
              </Box>
            </Box>
          ))
        )}
      </Paper>
    </Container>
  );
}

// =====================================================
// INFORMATION BOX
// =====================================================

function InfoBox({ icon, label, value }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        background: "#f8fafc",
        border: "1px solid #e5e7eb",
        height: "100%",
      }}
    >
      <Box display="flex" alignItems="center" gap={1.5}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            background: "#ede9fe",
            color: "#6d28d9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary">
            {label}
          </Typography>

          <Typography
            fontWeight="600"
            sx={{
              textTransform: "capitalize",
            }}
          >
            {value}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default RoomDetails;
