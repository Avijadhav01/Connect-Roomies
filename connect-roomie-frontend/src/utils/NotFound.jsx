import { Box, Typography, Button, Stack } from "@mui/material";
import { Home, ArrowBack } from "@mui/icons-material";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#fafafa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 3,
      }}
    >
      <Box
        sx={{
          textAlign: "center",
          maxWidth: 450,
        }}
      >
        {/* 404 */}
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: "5rem", sm: "7rem" },
            fontWeight: 700,
            color: "#d1d5db",
            lineHeight: 1,
          }}
        >
          404
        </Typography>

        {/* Heading */}
        <Typography
          variant="h5"
          sx={{ fontWeight: 600, mt: 1, color: "#111827" }}
        >
          Oops! Page not found
        </Typography>

        {/* Description */}
        <Typography
          sx={{
            mt: 1.5,
            color: "#6b7280",
            fontSize: "0.95rem",
          }}
        >
          The page you are looking for might have been removed, renamed, or is
          temporarily unavailable.
        </Typography>

        {/* Buttons */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
          mt={4}
        >
          <Button
            component={Link}
            to="/"
            variant="contained"
            startIcon={<Home />}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              textTransform: "none",
              boxShadow: "none",
            }}
          >
            Back to Home
          </Button>

          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={() => window.history.back()}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              textTransform: "none",
            }}
          >
            Go Back
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default NotFound;
