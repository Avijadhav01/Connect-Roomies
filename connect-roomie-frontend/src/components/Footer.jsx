import {
  Box,
  Typography,
  Container,
  Grid,
  Stack,
  Divider,
  Link,
  IconButton,
} from "@mui/material";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";

import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        mt: 8,
        background: "#111827",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          py: { xs: 5, md: 6 },
        }}
      >
        {/* ================= TOP SECTION ================= */}
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="flex-start">
          {/* ================= BRAND ================= */}
          <Grid item xs={12} md={5}>
            <Stack spacing={2}>
              {/* Logo + Brand */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                }}
              >
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "linear-gradient(135deg, #818cf8, #6366f1)",
                  }}
                >
                  <HomeRoundedIcon
                    sx={{
                      fontSize: 25,
                      color: "#fff",
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: "22px",
                    lineHeight: 1.2,
                    fontWeight: 700,
                    letterSpacing: "-0.3px",
                  }}
                >
                  Connect Roomies
                </Typography>
              </Box>

              {/* Description */}
              <Typography
                sx={{
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.62)",
                  maxWidth: "390px",
                }}
              >
                A smarter way to find roommates and rooms that fit your budget,
                lifestyle, and preferences.
              </Typography>

              {/* Trust Badge */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  width: "fit-content",
                  px: 1.4,
                  py: 0.7,
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <SecurityRoundedIcon
                  sx={{
                    fontSize: 17,
                    color: "#818cf8",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.65)",
                  }}
                >
                  Safe & trusted roommate discovery
                </Typography>
              </Box>

              {/* Social Icons */}
              <Stack direction="row" spacing={1}>
                <SocialButton>
                  <GitHubIcon />
                </SocialButton>

                <SocialButton>
                  <LinkedInIcon />
                </SocialButton>

                <SocialButton>
                  <InstagramIcon />
                </SocialButton>
              </Stack>
            </Stack>
          </Grid>

          {/* ================= FEATURES ================= */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography
              sx={{
                fontSize: "15px",
                fontWeight: 700,
                mb: 2.5,
                color: "#fff",
              }}
            >
              Features
            </Typography>

            <Stack spacing={1.8}>
              <FeatureItem icon={<GroupsRoundedIcon />} text="Smart Matching" />

              <FeatureItem
                icon={<SecurityRoundedIcon />}
                text="Verified Users"
              />

              <FeatureItem icon={<HomeRoundedIcon />} text="Affordable Rooms" />
            </Stack>
          </Grid>

          {/* ================= CONTACT ================= */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography
              sx={{
                fontSize: "15px",
                fontWeight: 700,
                mb: 2.5,
                color: "#fff",
              }}
            >
              Contact
            </Typography>

            <Stack spacing={1.8}>
              <ContactItem
                icon={<EmailRoundedIcon />}
                text="support@connectroomies.com"
              />

              <ContactItem
                icon={<LocationOnRoundedIcon />}
                text="Pune, Maharashtra"
              />

              <ContactItem icon={<PhoneRoundedIcon />} text="xxxx xxx xxx" />
            </Stack>
          </Grid>
        </Grid>

        {/* ================= DIVIDER ================= */}
        <Divider
          sx={{
            my: 5,
            borderColor: "rgba(255,255,255,0.08)",
          }}
        />

        {/* ================= BOTTOM SECTION ================= */}
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            justifyContent: "space-between",
            alignItems: {
              xs: "flex-start",
              md: "center",
            },
            gap: 2,
          }}
        >
          {/* Copyright */}
          <Typography
            sx={{
              fontSize: "13px",
              lineHeight: 1.5,
              color: "rgba(255,255,255,0.45)",
            }}
          >
            © {currentYear} Connect Roomies. All rights reserved.
          </Typography>

          {/* Bottom Links */}
          <Stack
            direction="row"
            spacing={3}
            alignItems="center"
            sx={{
              flexWrap: "wrap",
            }}
          >
            <Link
              href="#"
              underline="none"
              sx={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.45)",
                transition: "color 0.2s ease",

                "&:hover": {
                  color: "#a5b4fc",
                },
              }}
            >
              Privacy Policy
            </Link>

            <Link
              href="#"
              underline="none"
              sx={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.45)",
                transition: "color 0.2s ease",

                "&:hover": {
                  color: "#a5b4fc",
                },
              }}
            >
              Terms of Service
            </Link>

            <Typography
              sx={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.45)",
              }}
            >
              Crafted with{" "}
              <Box
                component="span"
                sx={{
                  color: "#f87171",
                }}
              >
                ♥
              </Box>{" "}
              by{" "}
              <Box
                component="span"
                sx={{
                  color: "#a5b4fc",
                  fontWeight: 600,
                }}
              >
                Avinash
              </Box>
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

/* =========================================================
   FEATURE ITEM
========================================================= */

function FeatureItem({ icon, text }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.2,
        minHeight: "28px",
        color: "rgba(255,255,255,0.65)",
        transition: "all 0.2s ease",

        "&:hover": {
          color: "#fff",
          transform: "translateX(3px)",
        },

        "& svg": {
          fontSize: 19,
          color: "#818cf8",
          flexShrink: 0,
        },
      }}
    >
      {icon}

      <Typography
        sx={{
          fontSize: "14px",
          lineHeight: 1.4,
        }}
      >
        {text}
      </Typography>
    </Box>
  );
}

/* =========================================================
   CONTACT ITEM
========================================================= */

function ContactItem({ icon, text }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.3,
        minHeight: "32px",
      }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(129,140,248,0.09)",
          color: "#818cf8",
          flexShrink: 0,

          "& svg": {
            fontSize: 17,
          },
        }}
      >
        {icon}
      </Box>

      <Typography
        sx={{
          fontSize: "14px",
          lineHeight: 1.4,
          color: "rgba(255,255,255,0.65)",
          wordBreak: "break-word",
        }}
      >
        {text}
      </Typography>
    </Box>
  );
}

/* =========================================================
   SOCIAL BUTTON
========================================================= */

function SocialButton({ children }) {
  return (
    <IconButton
      size="small"
      sx={{
        width: 34,
        height: 34,
        borderRadius: "8px",
        color: "rgba(255,255,255,0.55)",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.06)",

        transition: "all 0.2s ease",

        "& svg": {
          fontSize: 17,
        },

        "&:hover": {
          color: "#fff",
          background: "rgba(129,140,248,0.18)",
          borderColor: "rgba(129,140,248,0.25)",
          transform: "translateY(-2px)",
        },
      }}
    >
      {children}
    </IconButton>
  );
}

export default Footer;
