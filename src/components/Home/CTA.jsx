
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

import getCTA, {
  getCTASection,
} from "../../services/ctaService";

const defaultSection = {
  backgroundGradientStart: "#581C87",
  backgroundGradientMiddle: "#7E22CE",
  backgroundGradientEnd: "#9333EA",

  decorationBorderColor: "rgba(255,255,255,0.12)",
  decorationBackgroundColor: "rgba(255,255,255,0.06)",

  cardBackgroundColor: "rgba(255,255,255,0.10)",
  cardBorderColor: "rgba(255,255,255,0.20)",
  cardBoxShadow: "0 20px 60px rgba(35, 0, 65, 0.15)",
  cardBackdropBlur: "12px",

  badgeBackgroundColor: "rgba(255,255,255,0.14)",
  badgeBorderColor: "rgba(255,255,255,0.22)",
  badgeText: "LET'S GET STARTED",
  badgeTextColor: "#FFFFFF",
  badgeIconColor: "#FFFFFF",

  buttonBorderRadius: "12px",
  buttonShadow: "0 8px 25px rgba(35,0,65,0.16)",
  buttonHoverShadow: "0 14px 30px rgba(35,0,65,0.22)",
  buttonHoverTransform: "translateY(-4px)",
  buttonArrowHoverTransform: "translateX(5px)",

  bottomText: "Quality Work. On Time. Every Time.",
  bottomTextColor: "#F3E8FF",

  loadingBackgroundColor: "#FAF7FF",
  loadingColor: "#9333EA",
  loadingTextColor: "#806B91",

  emptyBackgroundColor: "#FAF7FF",
  emptyTextColor: "#806B91",
};

const CTA = () => {
  const [cta, setCta] = useState(null);
  const [section, setSection] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCTAData = async () => {
      try {
        const [ctaResult, sectionResult] =
          await Promise.allSettled([
            getCTA(),
            getCTASection(),
          ]);

        if (ctaResult.status === "fulfilled") {
          const response = ctaResult.value;

          if (response.success) {
            setCta(response.cta || null);
          }
        } else {
          console.error(
            "Error fetching CTA:",
            ctaResult.reason
          );
        }

        if (sectionResult.status === "fulfilled") {
          const response = sectionResult.value;

          setSection(response.ctaSection || {});
        } else {
          console.error(
            "Error fetching CTA section:",
            sectionResult.reason
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCTAData();
  }, []);

  const s = {
    ...defaultSection,
    ...section,
  };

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
          backgroundColor: s.loadingBackgroundColor,
        }}
      >
        <CircularProgress
          size={36}
          thickness={4}
          sx={{ color: s.loadingColor }}
        />

        <Typography sx={{ color: s.loadingTextColor }}>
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
          backgroundColor: s.emptyBackgroundColor,
        }}
      >
        <Typography sx={{ color: s.emptyTextColor }}>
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
          `linear-gradient(135deg, ${s.backgroundGradientStart} 0%, ${s.backgroundGradientMiddle} 50%, ${s.backgroundGradientEnd} 100%)`,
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
          border: `1px solid ${s.decorationBorderColor}`,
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
          border: `1px solid ${s.decorationBorderColor}`,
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
          backgroundColor: s.decorationBackgroundColor,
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
            backgroundColor: s.cardBackgroundColor,
            border: `1px solid ${s.cardBorderColor}`,
            backdropFilter: `blur(${s.cardBackdropBlur})`,
            boxShadow: s.cardBoxShadow,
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
              backgroundColor: s.badgeBackgroundColor,
              border: `1px solid ${s.badgeBorderColor}`,
            }}
          >
            <AutoAwesome
              sx={{
                fontSize: 17,
                color: s.badgeIconColor,
              }}
            />

            <Typography
              sx={{
                color: s.badgeTextColor,
                fontSize: "0.76rem",
                fontWeight: 700,
                letterSpacing: 1.3,
              }}
            >
              {s.badgeText}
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
              borderRadius: s.buttonBorderRadius,
              backgroundColor:
                cta.buttonBackgroundColor || "#FFFFFF",
              color: cta.buttonTextColor || "#581C87",
              fontSize: "0.95rem",
              fontWeight: 800,
              textTransform: "none",
              boxShadow: s.buttonShadow,
              transition: "all 0.3s ease",

              "& .MuiButton-endIcon": {
                transition: "transform 0.3s ease",
              },

              "&:hover": {
                backgroundColor:
                  cta.buttonHoverBackgroundColor || "#F3E8FF",
                color:
                  cta.buttonHoverTextColor || "#581C87",
                transform: s.buttonHoverTransform,
                boxShadow: s.buttonHoverShadow,

                "& .MuiButton-endIcon": {
                  transform: s.buttonArrowHoverTransform,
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
              color: s.bottomTextColor,
              fontSize: "0.8rem",
              opacity: 0.85,
            }}
          >
            {s.bottomText}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default CTA;
