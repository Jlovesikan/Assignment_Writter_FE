
import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Container,
  Typography,
  CircularProgress,
} from "@mui/material";

import {
  ArrowForward,
  AutoAwesome,
} from "@mui/icons-material";

import { Link } from "react-router-dom";

import getCTA from "../../services/ctaService";

const CTA = () => {
  const [cta, setCta] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCTA = async () => {
      try {
        const response = await getCTA();

        if (response.success) {
          setCta(response.cta || null);
        }
      } catch (error) {
        console.error("Error fetching CTA:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCTA();
  }, []);

  // Loading State
  if (loading) {
    return (
      <Box
        sx={{
          py: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          backgroundColor: "#FAF7FF",
        }}
      >
        <CircularProgress
          size={36}
          thickness={4}
          sx={{ color: "#9333EA" }}
        />

        <Typography sx={{ color: "#806B91" }}>
          Loading CTA...
        </Typography>
      </Box>
    );
  }

  // Empty State
  if (!cta) {
    return (
      <Box
        sx={{
          py: 6,
          textAlign: "center",
          backgroundColor: "#FAF7FF",
        }}
      >
        <Typography sx={{ color: "#806B91" }}>
          No CTA available at the moment.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 8, sm: 10, md: 12 },
        px: { xs: 2, sm: 3 },
        background:
          cta.backgroundColor ||
          "linear-gradient(135deg, #581C87 0%, #7E22CE 50%, #9333EA 100%)",
      }}
    >
      {/* Decorative Circles */}
      <Box
        sx={{
          position: "absolute",
          top: -100,
          left: -80,
          width: 280,
          height: 280,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.12)",
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          bottom: -150,
          right: -70,
          width: 350,
          height: 350,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.12)",
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          top: "15%",
          right: "12%",
          width: 100,
          height: 100,
          borderRadius: "50%",
          backgroundColor: "rgba(255,255,255,0.06)",
          filter: "blur(2px)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="md"
        sx={{
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* CTA Card */}
        <Box
          sx={{
            textAlign: "center",
            px: { xs: 2.5, sm: 5, md: 7 },
            py: { xs: 5, sm: 6, md: 7 },
            borderRadius: { xs: 4, md: 5 },
            backgroundColor: "rgba(255,255,255,0.10)",
            border: "1px solid rgba(255,255,255,0.20)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 20px 60px rgba(35, 0, 65, 0.15)",
          }}
        >
          {/* Badge */}
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 0.9,
              mb: 3,
              borderRadius: 10,
              backgroundColor: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.22)",
            }}
          >
            <AutoAwesome
              sx={{
                fontSize: 17,
                color: cta.headingColor || "#FFFFFF",
              }}
            />

            <Typography
              sx={{
                color: cta.headingColor || "#FFFFFF",
                fontSize: "0.76rem",
                fontWeight: 700,
                letterSpacing: 1.3,
              }}
            >
              LET'S GET STARTED
            </Typography>
          </Box>

          {/* Heading */}
          <Typography
            component="h2"
            sx={{
              color: cta.headingColor || "#FFFFFF",
              fontWeight: 800,
              fontSize: {
                xs: "1.9rem",
                sm: "2.4rem",
                md: "3rem",
              },
              lineHeight: 1.25,
              mb: 2.5,
              fontFamily: "var(--heading)",
            }}
          >
            {cta.heading}
          </Typography>

          {/* Description */}
          <Typography
            sx={{
              color: cta.descriptionColor || "#F3E8FF",
              fontSize: {
                xs: "0.92rem",
                sm: "1rem",
                md: "1.05rem",
              },
              lineHeight: 1.9,
              maxWidth: 650,
              mx: "auto",
              mb: 4,
              fontFamily: "var(--sans)",
            }}
          >
            {cta.description}
          </Typography>

          {/* Button */}
          <Button
            component={Link}
            to={cta.buttonLink || "/orders/create"}
            variant="contained"
            endIcon={<ArrowForward />}
            sx={{
              px: { xs: 3, sm: 4 },
              py: 1.5,
              minHeight: 52,
              borderRadius: 3,
              backgroundColor:
                cta.buttonBackgroundColor || "#FFFFFF",
              color: cta.buttonTextColor || "#581C87",
              fontSize: "0.95rem",
              fontWeight: 800,
              textTransform: "none",
              boxShadow: "0 8px 25px rgba(35,0,65,0.16)",
              transition: "all 0.3s ease",

              "& .MuiButton-endIcon": {
                transition: "transform 0.3s ease",
              },

              "&:hover": {
                backgroundColor:
                  cta.buttonHoverBackgroundColor || "#F3E8FF",
                color:
                  cta.buttonHoverTextColor || "#581C87",
                transform: "translateY(-4px)",
                boxShadow: "0 14px 30px rgba(35,0,65,0.22)",

                "& .MuiButton-endIcon": {
                  transform: "translateX(5px)",
                },
              },
            }}
          >
            {cta.buttonText}
          </Button>

          {/* Bottom Text */}
          <Typography
            sx={{
              mt: 3,
              color: cta.descriptionColor || "#F3E8FF",
              fontSize: "0.8rem",
              opacity: 0.85,
            }}
          >
            Quality Work. On Time. Every Time.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default CTA;
