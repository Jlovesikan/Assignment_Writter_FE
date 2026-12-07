
import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  CircularProgress,
} from "@mui/material";

import {
  ArrowForward,
  AutoAwesome,
} from "@mui/icons-material";

import { Link } from "react-router-dom";

import getHeroService from "../../services/heroService.js";

const HeroSection = () => {
  const [hero, setHero] = useState([]);
  const [loadingHero, setLoadingHero] = useState(true);

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const data = await getHeroService();
        setHero(data.herosection || data.data || []);
      } catch (error) {
        console.error("Error fetching HeroSection:", error);
      } finally {
        setLoadingHero(false);
      }
    };

    fetchHero();
  }, []);

  const getImageUrl = (image) => {
    if (!image) return "";

    const formattedImage = image.replace(/\\/g, "/");

    return `http://localhost:5000/${formattedImage}`;
  };

  return (
    <Box
      sx={{
        bgcolor: "#FAF7FF",
        py: { xs: 4, sm: 6, md: 7 },
        px: { xs: 2, sm: 3 },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        {/* HERO CONTAINER */}
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: { xs: 3, md: 5 },
            background: `linear-gradient(125deg, ${
              hero[0]?.backgroundGradientStart || "#F5EDFF"
            } 0%, ${
              hero[0]?.backgroundGradientEnd || "#E9D5FF"
            } 48%, ${
              hero[0]?.backgroundColor || "#F8F3FF"
            } 100%)`,
            border: "1px solid rgba(168, 85, 247, 0.18)",
            boxShadow: "0 18px 50px rgba(88, 28, 135, 0.09)",
            px: { xs: 2.5, sm: 4, md: 6 },
            py: { xs: 4, sm: 5, md: 6 },
            "&::before": {
              content: '""',
              position: "absolute",
              width: 300,
              height: 300,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.28)",
              top: -170,
              right: -80,
              pointerEvents: "none",
            },
            "&::after": {
              content: '""',
              position: "absolute",
              width: 220,
              height: 220,
              borderRadius: "50%",
              bgcolor: hero[0]?.decorationColor
                ? `${hero[0].decorationColor}20`
                : "rgba(192,132,252,0.12)",
              bottom: -130,
              left: "35%",
              pointerEvents: "none",
            },
          }}
        >
          {loadingHero ? (
            <Box
              sx={{
                minHeight: 350,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <CircularProgress sx={{ color: "#9333EA" }} />
              <Typography sx={{ color: "#6B21A8", fontWeight: 600 }}>
                Loading hero section...
              </Typography>
            </Box>
          ) : hero.length === 0 ? (
            <Box
              sx={{
                minHeight: 250,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                sx={{
                  color: "#6B21A8",
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                No hero content available.
              </Typography>
            </Box>
          ) : (
            hero.map((item) => (
              <Grid
                container
                spacing={{ xs: 4, md: 5 }}
                key={item._id}
                sx={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {/* LEFT CONTENT */}
                <Grid
                  size={{ xs: 12, md: 6 }}
                  sx={{
                    order: { xs: 2, md: 1 },
                  }}
                >
                  <Box sx={{ maxWidth: 570 }}>
                    {/* SMALL LABEL */}
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        bgcolor: "rgba(147, 51, 234, 0.10)",
                        border: "1px solid rgba(147, 51, 234, 0.15)",
                        borderRadius: 10,
                        px: 2,
                        py: 0.8,
                        mb: 2.5,
                      }}
                    >
                      <AutoAwesome
                        sx={{
                          color: item.subtitleColor || "#9333EA",
                          fontSize: 17,
                        }}
                      />

                      <Typography
                        sx={{
                          color: item.subtitleColor || "#7E22CE",
                          fontSize: "0.76rem",
                          fontWeight: 800,
                          letterSpacing: 1,
                        }}
                      >
                        {item.subtitle || "QUALITY WORK. ON TIME."}
                      </Typography>
                    </Box>

                    {/* TITLE */}
                    <Typography
                      variant="h1"
                      sx={{
                        color: item.titleColor || "#3B0764",
                        fontWeight: 800,
                        fontSize: {
                          xs: "2.15rem",
                          sm: "2.8rem",
                          md: "3.4rem",
                          lg: "3.8rem",
                        },
                        lineHeight: 1.16,
                        letterSpacing: "-1.5px",
                        fontFamily: "var(--heading)",
                        wordBreak: "break-word",
                      }}
                    >
                      {item.title || "Professional Assignment Writing Service"}
                    </Typography>

                    {/* DESCRIPTION */}
                    <Typography
                      sx={{
                        color: item.descriptionColor || "#6B21A8",
                        fontSize: {
                          xs: "0.95rem",
                          sm: "1.02rem",
                          md: "1.08rem",
                        },
                        mt: 2.5,
                        lineHeight: 1.9,
                        maxWidth: 520,
                        fontFamily: "var(--sans)",
                        whiteSpace: "pre-line",
                      }}
                    >
                      {item.description ||
                        "Get professional assignment writing support with quality work, timely delivery and reliable academic assistance."}
                    </Typography>

                    {/* CTA BUTTON */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: {
                          xs: "center",
                          md: "flex-start",
                        },
                        mt: 4,
                      }}
                    >
                      <Button
                        component={Link}
                        to={item.buttonLink || "/dashboard"}
                        variant="contained"
                        endIcon={<ArrowForward />}
                        sx={{
                          bgcolor: item.buttonColor || "#9333EA",
                          color: item.buttonTextColor || "#FFFFFF",
                          px: 3.5,
                          py: 1.5,
                          borderRadius: 2.5,
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          boxShadow:
                            "0 8px 20px rgba(147, 51, 234, 0.22)",
                          transition: "all 0.25s ease",

                          "&:hover": {
                            bgcolor: item.buttonHoverColor || "#7E22CE",
                            transform: "translateY(-3px)",
                            boxShadow:
                              "0 12px 25px rgba(147, 51, 234, 0.30)",
                          },

                          "& .MuiButton-endIcon": {
                            transition: "transform 0.25s ease",
                          },

                          "&:hover .MuiButton-endIcon": {
                            transform: "translateX(4px)",
                          },
                        }}
                      >
                        {item.buttonText || "Get Started"}
                      </Button>
                    </Box>
                  </Box>
                </Grid>

                {/* RIGHT IMAGE */}
                <Grid
                  size={{ xs: 12, md: 6 }}
                  sx={{
                    order: { xs: 1, md: 2 },
                  }}
                >
                  {item.heroImage && (
                    <Box
                      sx={{
                        position: "relative",
                        maxWidth: 540,
                        mx: "auto",
                        p: { xs: 0, sm: 1.5 },
                      }}
                    >
                      {/* Image decoration */}
                      <Box
                        sx={{
                          position: "absolute",
                          width: "75%",
                          height: "80%",
                          top: 0,
                          right: 0,
                          bgcolor: item.decorationColor
                            ? `${item.decorationColor}30`
                            : "rgba(168,85,247,0.18)",
                          borderRadius: 5,
                          transform: "rotate(4deg)",
                        }}
                      />

                      <Box
                        component="img"
                        src={getImageUrl(item.heroImage)}
                        alt={item.title || "Hero image"}
                        sx={{
                          position: "relative",
                          zIndex: 1,
                          width: "100%",
                          height: {
                            xs: 230,
                            sm: 340,
                            md: 390,
                            lg: 420,
                          },
                          objectFit: "cover",
                          display: "block",
                          borderRadius: { xs: 3, md: 4 },
                          border: "5px solid rgba(255,255,255,0.9)",
                          boxShadow:
                            "0 18px 40px rgba(88, 28, 135, 0.18)",
                          transition: "transform 0.35s ease",

                          "&:hover": {
                            transform: "scale(1.02)",
                          },
                        }}
                      />
                    </Box>
                  )}
                </Grid>
              </Grid>
            ))
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
