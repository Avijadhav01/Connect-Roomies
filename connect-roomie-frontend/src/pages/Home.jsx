import { useEffect, useState, useRef } from "react";
import {
  Container,
  Typography,
  Box,
  IconButton,
  Paper,
  Stack,
  Chip,
  Button,
} from "@mui/material";

import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import SentimentDissatisfiedRoundedIcon from "@mui/icons-material/SentimentDissatisfiedRounded";

import RoomCard from "../components/RoomCard";
import Loader from "../components/Loader";
import { getRooms } from "../services/roomService";

function Home() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const scrollRef = useRef(null);
  const intervalRef = useRef(null);

  // ================= ROOM RECOMMENDATION =================
  const getRoomMatch = (room) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || !room) {
      return {
        score: 0,
        matchedFactors: [],
      };
    }

    let score = 0;
    const matchedFactors = [];

    // ================= LOCATION — 20 =================

    if (
      user.city &&
      room.location &&
      room.location.toLowerCase().includes(user.city.toLowerCase())
    ) {
      score += 20;
      matchedFactors.push("Location matches");
    }

    // ================= BUDGET — 20 =================

    // BUDGET — 20
    if (user.budget && room.rent) {
      if (room.rent <= user.budget) {
        score += 20;
        matchedFactors.push("Within your budget");
      } else {
        const difference = room.rent - user.budget;

        if (difference <= 1000) {
          score += 15;
          matchedFactors.push("Slightly above your budget");
        } else if (difference <= 2000) {
          score += 10;
        } else if (difference <= 3000) {
          score += 5;
        }
      }
    }

    // ================= ROOM TYPE — 15 =================

    if (
      user.preferredRoomType &&
      room.roomType &&
      user.preferredRoomType === room.roomType
    ) {
      score += 15;
      matchedFactors.push("Preferred room type");
    }

    // ================= FURNISHED — 10 =================

    if (
      user.preferredFurnished !== null &&
      user.preferredFurnished !== undefined &&
      room.furnished !== null &&
      room.furnished !== undefined
    ) {
      if (user.preferredFurnished === room.furnished) {
        score += 10;
        matchedFactors.push(
          room.furnished
            ? "Furnished as preferred"
            : "Unfurnished as preferred",
        );
      }
    }

    // ================= FOOD — 10 =================

    if (user.foodPreference && room.foodPreference) {
      if (
        user.foodPreference === "ANY" ||
        room.foodPreference === "ANY" ||
        user.foodPreference === room.foodPreference
      ) {
        score += 10;
        matchedFactors.push("Food preference matches");
      }
    }

    // ================= SMOKING — 10 =================

    if (
      user.smoking !== null &&
      user.smoking !== undefined &&
      room.smokingAllowed !== null &&
      room.smokingAllowed !== undefined
    ) {
      if (user.smoking === room.smokingAllowed) {
        score += 10;
        matchedFactors.push(
          user.smoking
            ? "Smoking preference matches"
            : "Non-smoking preference matches",
        );
      }
    }

    // ================= PETS — 5 =================

    if (
      user.pets !== null &&
      user.pets !== undefined &&
      room.petsAllowed !== null &&
      room.petsAllowed !== undefined
    ) {
      if (user.pets === room.petsAllowed) {
        score += 5;
        matchedFactors.push("Pet preference matches");
      }
    }

    // ================= GENDER — 5 =================

    if (user.gender && room.preferredGender) {
      if (
        room.preferredGender === "ANY" ||
        room.preferredGender === user.gender
      ) {
        score += 5;
        matchedFactors.push("Gender preference matches");
      }
    }

    // ================= AMENITIES — 5 =================

    if (room.amenities) {
      score += 5;
      matchedFactors.push("Amenities available");
    }

    return {
      score,
      matchedFactors,
    };
  };

  // ================= FETCH ROOMS =================
  useEffect(() => {
    getRooms()
      .then((res) => {
        const recommendedRooms = res.data
          .map((room) => {
            const match = getRoomMatch(room);

            return {
              ...room,
              matchScore: match.score,
              matchedFactors: match.matchedFactors,
            };
          })
          .sort((a, b) => b.matchScore - a.matchScore);

        setRooms(recommendedRooms);
      })
      .catch((err) => {
        console.error(err?.response?.data);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // ================= AUTO SLIDE =================
  useEffect(() => {
    if (!loading) startAutoSlide();
    return () => stopAutoSlide();
  }, [loading]);

  const startAutoSlide = () => {
    intervalRef.current = setInterval(() => {
      const container = scrollRef.current;
      if (!container) return;

      const isEnd =
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 10;

      if (isEnd) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: 300, behavior: "smooth" });
      }
    }, 3000);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  if (loading) return <Loader />;

  const topRooms = rooms.slice(0, 5);
  const showArrows = topRooms.length > 1;

  return (
    <>
      {/* ================= HERO ================= */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: {
            xs: "72vh",
            sm: "78vh",
            md: "82vh",
          },
          minHeight: "560px",
          overflow: "hidden",
        }}
      >
        {/* HERO IMAGE */}

        <Box
          component="img"
          src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80"
          alt="Room interior"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            transform: "scale(1.02)",
          }}
        />

        {/* GRADIENT OVERLAY */}

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.25) 0%, rgba(15,23,42,0.55) 55%, rgba(15,23,42,0.88) 100%)",
          }}
        />

        {/* HERO CONTENT */}

        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            color: "white",
            width: "calc(100% - 32px)",
            maxWidth: "850px",
          }}
        >
          {/* SMALL LABEL */}

          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.8,
              px: 1.8,
              py: 0.8,
              mb: 2.5,
              borderRadius: "999px",
              backgroundColor: "rgba(255,255,255,0.13)",
              border: "1px solid rgba(255,255,255,0.25)",
              backdropFilter: "blur(10px)",
            }}
          >
            <AutoAwesomeRoundedIcon
              sx={{
                fontSize: 17,
                color: "#c4b5fd",
              }}
            />

            <Typography
              sx={{
                fontSize: {
                  xs: "11px",
                  sm: "12px",
                },
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Smart Room Discovery
            </Typography>
          </Box>

          {/* TITLE */}

          <Typography
            component="h1"
            sx={{
              fontSize: {
                xs: "2.35rem",
                sm: "3.2rem",
                md: "4.25rem",
              },
              lineHeight: {
                xs: 1.12,
                md: 1.05,
              },
              fontWeight: 800,
              letterSpacing: "-0.035em",
              textShadow: "0 4px 20px rgba(0,0,0,0.25)",
            }}
          >
            Find Your Perfect
            <Box
              component="span"
              sx={{
                display: {
                  xs: "block",
                  sm: "inline",
                },
                color: "#c4b5fd",
                ml: {
                  xs: 0,
                  sm: 1.5,
                },
              }}
            >
              Room 🏠
            </Box>
          </Typography>

          {/* SUBTITLE */}

          <Typography
            sx={{
              mt: 2.5,
              mx: "auto",
              maxWidth: "650px",
              fontSize: {
                xs: "14px",
                sm: "16px",
                md: "18px",
              },
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.88)",
              fontWeight: 400,
            }}
          >
            Discover rooms and roommates that match your lifestyle, preferences,
            and budget.
          </Typography>

          {/* CTA */}

          <Button
            variant="contained"
            startIcon={<SearchRoundedIcon />}
            onClick={() =>
              window.scrollTo({
                top: window.innerHeight,
                behavior: "smooth",
              })
            }
            sx={{
              mt: 4,
              px: 3.5,
              py: 1.45,
              borderRadius: "12px",
              textTransform: "none",
              fontSize: "15px",
              fontWeight: 700,
              background: "linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)",
              boxShadow: "0 10px 30px rgba(99,102,241,0.35)",
              "&:hover": {
                background: "linear-gradient(135deg, #6d28d9 0%, #4f46e5 100%)",
                transform: "translateY(-2px)",
                boxShadow: "0 14px 35px rgba(99,102,241,0.42)",
              },
              transition: "all 0.25s ease",
            }}
          >
            Explore Rooms
          </Button>
        </Box>

        {/* BOTTOM FADE */}

        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "10px",
            background:
              "linear-gradient(to top, rgba(248,250,252,1), transparent)",
            pointerEvents: "none",
          }}
        />
      </Box>

      {/* ================= CONTENT ================= */}

      <Container
        maxWidth="lg"
        sx={{
          mt: {
            xs: 3,
            md: 5,
          },
          mb: 6,
        }}
      >
        {/* ================= RECOMMENDED ROOMS ================= */}

        <Box
          sx={{
            mb: 2.5,
            display: "flex",
            alignItems: {
              xs: "flex-start",
              sm: "center",
            },
            justifyContent: "space-between",
            gap: 2,
            flexDirection: {
              xs: "column",
              sm: "row",
            },
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography
                component="h2"
                sx={{
                  fontSize: {
                    xs: "21px",
                    sm: "24px",
                  },
                  fontWeight: 800,
                  color: "#111827",
                  letterSpacing: "-0.02em",
                }}
              >
                Recommended Rooms
              </Typography>

              <Typography
                sx={{
                  fontSize: "20px",
                }}
              >
                🔥
              </Typography>
            </Box>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: "13px",
                color: "#6b7280",
              }}
            >
              Rooms selected based on your preferences
            </Typography>
          </Box>

          {topRooms.length > 0 && (
            <Chip
              icon={<AutoAwesomeRoundedIcon sx={{ fontSize: 16 }} />}
              label="Personalized for you"
              size="small"
              sx={{
                height: 30,
                borderRadius: "8px",
                backgroundColor: "#f5f3ff",
                color: "#6d28d9",
                border: "1px solid #ddd6fe",
                fontSize: "12px",
                fontWeight: 700,
                "& .MuiChip-icon": {
                  color: "#7c3aed",
                },
              }}
            />
          )}
        </Box>

        {/* ================= CAROUSEL ================= */}

        <Box
          sx={{
            position: "relative",
            mb: 6,
          }}
        >
          {/* LEFT ARROW */}

          {showArrows && (
            <IconButton
              onClick={scrollLeft}
              aria-label="Previous rooms"
              sx={{
                position: "absolute",
                left: {
                  xs: 0,
                  md: -18,
                },
                top: "42%",
                transform: "translateY(-50%)",
                zIndex: 10,
                width: 42,
                height: 42,
                backgroundColor: "rgba(255,255,255,0.96)",
                border: "1px solid #e5e7eb",
                boxShadow: "0 8px 25px rgba(15,23,42,0.14)",
                "&:hover": {
                  backgroundColor: "#ffffff",
                  boxShadow: "0 10px 28px rgba(15,23,42,0.20)",
                  transform: "translateY(-50%) scale(1.05)",
                },
                transition: "all 0.2s ease",
              }}
            >
              <ArrowBackIosNewIcon
                sx={{
                  fontSize: 17,
                  color: "#374151",
                }}
              />
            </IconButton>
          )}

          {/* ROOMS */}

          <Box
            ref={scrollRef}
            onMouseEnter={stopAutoSlide}
            onMouseLeave={startAutoSlide}
            sx={{
              display: "flex",
              gap: {
                xs: 1.5,
                sm: 2,
              },
              overflowX: "auto",
              scrollBehavior: "smooth",
              px: {
                xs: 1,
                sm: 2,
              },
              pt: 1,
              pb: 2,

              "&::-webkit-scrollbar": {
                display: "none",
              },

              scrollbarWidth: "none",

              "& > *": {
                flexShrink: 0,
              },
            }}
          >
            {topRooms.length === 0 ? (
              <Paper
                elevation={0}
                sx={{
                  width: "100%",
                  minHeight: 240,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "18px",
                  border: "1px dashed #d1d5db",
                  backgroundColor: "#f9fafb",
                  px: 3,
                  py: 5,
                }}
              >
                <Box
                  sx={{
                    width: 58,
                    height: 58,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f3f4f6",
                    mb: 2,
                  }}
                >
                  <SentimentDissatisfiedRoundedIcon
                    sx={{
                      fontSize: 28,
                      color: "#9ca3af",
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#374151",
                  }}
                >
                  No rooms available
                </Typography>

                <Typography
                  sx={{
                    mt: 0.7,
                    fontSize: "13px",
                    color: "#9ca3af",
                    textAlign: "center",
                  }}
                >
                  We couldn't find rooms matching your preferences.
                </Typography>
              </Paper>
            ) : (
              topRooms.map((room) => {
                const matchScore = room.matchScore ?? 0;

                return (
                  <Box
                    key={room.id}
                    sx={{
                      minWidth: {
                        xs: "250px",
                        sm: "260px",
                        md: "270px",
                      },
                      width: {
                        xs: "250px",
                        sm: "260px",
                        md: "270px",
                      },
                      position: "relative",
                      overflow: "visible",

                      "& .room-card-wrapper": {
                        transition: "transform 0.25s ease",
                      },

                      "&:hover .room-card-wrapper": {
                        transform: "translateY(-5px)",
                      },
                    }}
                  >
                    <Box className="room-card-wrapper">
                      <RoomCard room={room} />
                    </Box>

                    {/* RECOMMENDED BADGE */}

                    {matchScore >= 70 && (
                      <Chip
                        icon={
                          <AutoAwesomeRoundedIcon
                            sx={{
                              fontSize: 14,
                              color: "inherit !important",
                            }}
                          />
                        }
                        label="Recommended"
                        size="small"
                        sx={{
                          position: "absolute",
                          top: 10,
                          right: 10,
                          zIndex: 5,
                          height: 27,
                          px: 0.5,
                          borderRadius: "7px",
                          fontSize: "11px",
                          fontWeight: 800,
                          backgroundColor: "#166534",
                          color: "#ffffff",
                          boxShadow: "0 5px 14px rgba(0,0,0,0.18)",
                          "& .MuiChip-icon": {
                            marginLeft: "5px",
                          },
                        }}
                      />
                    )}

                    {/* MATCH INFORMATION */}

                    <Box
                      sx={{
                        mt: 1.2,
                        mx: 0.5,
                        px: 1.3,
                        py: 1.2,
                        borderRadius: "10px",
                        backgroundColor:
                          matchScore >= 80
                            ? "#f0fdf4"
                            : matchScore >= 60
                              ? "#fffbeb"
                              : "#f9fafb",
                        border: "1px solid",
                        borderColor:
                          matchScore >= 80
                            ? "#dcfce7"
                            : matchScore >= 60
                              ? "#fef3c7"
                              : "#f3f4f6",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 0.5,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "12px",
                            fontWeight: 800,
                            color:
                              matchScore >= 80
                                ? "#15803d"
                                : matchScore >= 60
                                  ? "#b45309"
                                  : "#6b7280",
                          }}
                        >
                          {matchScore}% Match
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: "11px",
                            color: "#9ca3af",
                          }}
                        >
                          Compatibility
                        </Typography>
                      </Box>

                      {/* MATCH BAR */}

                      <Box
                        sx={{
                          width: "100%",
                          height: 5,
                          borderRadius: "999px",
                          backgroundColor: "rgba(0,0,0,0.06)",
                          overflow: "hidden",
                          mb: 1,
                        }}
                      >
                        <Box
                          sx={{
                            width: `${Math.min(matchScore, 100)}%`,
                            height: "100%",
                            borderRadius: "999px",
                            background:
                              matchScore >= 80
                                ? "linear-gradient(90deg, #22c55e, #16a34a)"
                                : matchScore >= 60
                                  ? "linear-gradient(90deg, #f59e0b, #d97706)"
                                  : "#9ca3af",
                            transition: "width 0.4s ease",
                          }}
                        />
                      </Box>

                      {/* MATCH FACTORS */}

                      {room.matchedFactors?.length > 0 && (
                        <Box>
                          {room.matchedFactors
                            .slice(0, 3)
                            .map((factor, index) => (
                              <Typography
                                key={index}
                                sx={{
                                  display: "block",
                                  fontSize: "11px",
                                  lineHeight: 1.7,
                                  color: "#6b7280",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                <Box
                                  component="span"
                                  sx={{
                                    color: "#16a34a",
                                    fontWeight: 800,
                                    mr: 0.5,
                                  }}
                                >
                                  ✓
                                </Box>
                                {factor}
                              </Typography>
                            ))}
                        </Box>
                      )}
                    </Box>
                  </Box>
                );
              })
            )}
          </Box>

          {/* RIGHT ARROW */}

          {showArrows && (
            <IconButton
              onClick={scrollRight}
              aria-label="Next rooms"
              sx={{
                position: "absolute",
                right: {
                  xs: 0,
                  md: -18,
                },
                top: "42%",
                transform: "translateY(-50%)",
                zIndex: 10,
                width: 42,
                height: 42,
                backgroundColor: "rgba(255,255,255,0.96)",
                border: "1px solid #e5e7eb",
                boxShadow: "0 8px 25px rgba(15,23,42,0.14)",
                "&:hover": {
                  backgroundColor: "#ffffff",
                  boxShadow: "0 10px 28px rgba(15,23,42,0.20)",
                  transform: "translateY(-50%) scale(1.05)",
                },
                transition: "all 0.2s ease",
              }}
            >
              <ArrowForwardIosIcon
                sx={{
                  fontSize: 17,
                  color: "#374151",
                }}
              />
            </IconButton>
          )}
        </Box>

        {/* ================= BANNER ================= */}

        <Paper
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            p: {
              xs: 2.5,
              sm: 3.5,
            },
            borderRadius: "20px",
            background:
              "linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #9333ea 100%)",
            color: "white",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "0 18px 45px rgba(79,70,229,0.18)",
          }}
        >
          {/* DECORATIVE CIRCLE */}

          <Box
            sx={{
              position: "absolute",
              width: 180,
              height: 180,
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.07)",
              right: -55,
              top: -75,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 100,
              height: 100,
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.05)",
              right: 80,
              bottom: -60,
            }}
          />

          <Stack
            direction={{
              xs: "column",
              sm: "row",
            }}
            spacing={{
              xs: 2,
              sm: 3,
            }}
            alignItems={{
              xs: "flex-start",
              sm: "center",
            }}
            justifyContent="space-between"
            sx={{
              position: "relative",
              zIndex: 1,
            }}
          >
            <Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 1,
                }}
              >
                <HomeRoundedIcon
                  sx={{
                    fontSize: 23,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: {
                      xs: "17px",
                      sm: "19px",
                    },
                    fontWeight: 800,
                  }}
                >
                  Live Together, Save Together
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: "13px",
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.88)",
                  maxWidth: "650px",
                }}
              >
                Find roommates who match your lifestyle — chill, study, or work
                together.
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: "13px",
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.88)",
                  maxWidth: "650px",
                }}
              >
                Connect Roomies helps you find the perfect living experience.
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                px: 2,
                py: 1,
                borderRadius: "10px",
                backgroundColor: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.16)",
                whiteSpace: "nowrap",
              }}
            >
              <AutoAwesomeRoundedIcon
                sx={{
                  fontSize: 17,
                }}
              />

              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                Find your match
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </>
  );
}

export default Home;
