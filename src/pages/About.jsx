
import { useEffect, useState } from "react";

import {
  Box,
  Container,
  Typography,
  CircularProgress,
  Alert,
  Grid,
  Paper,
  Stack,
  Divider,
} from "@mui/material";

import {
  School,
  AssignmentTurnedIn,
  Groups,
  EditNote,
  TrackChanges,
  Visibility,
  ArrowForward,
  AutoAwesome,
} from "@mui/icons-material";

import { getAbout } from "../services/aboutService";
import { getAboutSection } from "../services/aboutService";

const PRIMARY = "#581C87";
const SECONDARY = "#9333EA";
const PAGE_BG = "#FAF7FF";
const LIGHT_PURPLE = "#F3E8FF";
const TEXT = "#6B6375";
const BORDER = "#E9D5FF";

const About = () => {
  const [about, setAbout] = useState(null);
  const [sectionSettings, setSectionSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch About Content and About Design Settings
  useEffect(() => {
    const fetchAbout = async () => {
      try {
        setLoading(true);
        setError("");

        const [aboutResult, settingsResult] = await Promise.allSettled([
          getAbout(),
          getAboutSection(),
        ]);

        // ABOUT CONTENT
        if (aboutResult.status === "fulfilled") {
          const data = aboutResult.value;

          if (data.success && data.getabout?.length > 0) {
            const activeAbout = data.getabout.find(
              (item) =>
                item.isActive === true || item.isActive === "true"
            );

            setAbout(activeAbout || data.getabout[0]);
          } else {
            setAbout(null);
          }
        } else {
          throw aboutResult.reason;
        }

        // ABOUT DESIGN SETTINGS
        if (settingsResult.status === "fulfilled") {
          const settingsData = settingsResult.value;

          setSectionSettings(settingsData.aboutSection || null);
        } else {
          console.warn(
            "About Section Settings API Error:",
            settingsResult.reason
          );

          // Settings API fail aana default colors use pannum
          setSectionSettings(null);
        }
      } catch (err) {
        console.error("About API Error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load About information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, []);

  // Loading
  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: PAGE_BG,
        }}
      >
        <CircularProgress sx={{ color: SECONDARY }} />
      </Box>
    );
  }

  // Error
  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  // No About Data
  if (!about) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="info">
          About information is currently unavailable.
        </Alert>
      </Container>
    );
  }

  // Dynamic Design Settings
  const design = sectionSettings || {};

  // Statistics
  const statistics = [
    {
      label: about.experienceLabel || "Years Experience",
      value: about.experienceYears,
      icon: School,
    },
    {
      label: about.assignmentsLabel || "Completed Assignments",
      value: about.completedAssignments,
      icon: AssignmentTurnedIn,
    },
    {
      label: about.studentsLabel || "Happy Students",
      value: about.happyStudents,
      icon: Groups,
    },
    {
      label: about.writersLabel || "Expert Writers",
      value: about.expertWriters,
      icon: EditNote,
    },
  ];

  // Image URL
  const imageUrl = about.image
    ? `http://localhost:5000/${about.image.replace(/\\/g, "/")}`
    : "";

  // Section Label
  const sectionLabel = {
    color: design.aboutLabelColor || SECONDARY,
    fontWeight: 800,
    letterSpacing: 2,
    fontSize: 12,
    mb: 2,
    textAlign: "center",
    textTransform: "uppercase",
  };

  // Heading Style
  const headingStyle = {
    color: design.purposeHeadingColor || PRIMARY,
    fontWeight: 800,
    fontSize: { xs: 26, sm: 32, md: 38 },
    lineHeight: 1.3,
    textAlign: "center",
  };

  // Purpose Cards
  const purposeCard = {
    p: { xs: 2.5, sm: 3, md: 4 },
    height: "100%",
    boxSizing: "border-box",
    backgroundColor: design.cardBackgroundColor || "#FFFFFF",
    border: `1px solid ${design.cardBorderColor || BORDER}`,
    borderRadius: 4,
    transition: "all 0.3s ease",
    overflow: "hidden",

    "&:hover": {
      transform: { xs: "none", md: "translateY(-6px)" },
      borderColor: design.accentColor || "#C084FC",
      boxShadow: "0 16px 35px rgba(88,28,135,0.10)",
    },
  };

  return (
    <Box
      sx={{
        backgroundColor: design.aboutBackground || PAGE_BG,
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      {/* HERO SECTION */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background:
            design.heroBackground ||
            "linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 45%, #C084FC 100%)",
          py: { xs: 8, md: 12 },
          px: 2,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 260,
            height: 260,
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.20)",
            top: -100,
            right: -50,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 180,
            height: 180,
            borderRadius: "50%",
            backgroundColor: "rgba(147,51,234,0.10)",
            bottom: -90,
            left: "8%",
          }}
        />

        <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
          <Stack
            spacing={2}
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                backgroundColor: "rgba(255,255,255,0.65)",
                border: "1px solid rgba(255,255,255,0.8)",
                borderRadius: 20,
                px: 2.5,
                py: 1,
                boxShadow: "0 4px 15px rgba(147,51,234,0.10)",
              }}
            >
              <AutoAwesome
                sx={{
                  color: design.iconColor || SECONDARY,
                  fontSize: 18,
                  filter:
                    "drop-shadow(0 0 5px rgba(168,85,247,0.7))",
                }}
              />

              <Typography
                sx={{
                  color: design.heroTitleColor || PRIMARY,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 1.8,
                }}
              >
                {about.heroLabel}
              </Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                color: design.heroTitleColor || PRIMARY,
                fontWeight: 900,
                fontSize: {
                  xs: "2.2rem",
                  sm: "2.8rem",
                  md: "3.7rem",
                },
                lineHeight: 1.15,
                textAlign: "center",
              }}
            >
              {about.title}
            </Typography>

            {about.subtitle && (
              <Typography
                sx={{
                  color: design.heroSubtitleColor || "#6B537D",
                  maxWidth: 680,
                  mx: "auto",
                  lineHeight: 1.9,
                  fontSize: { xs: 14, md: 16 },
                  textAlign: "center",
                }}
              >
                {about.subtitle}
              </Typography>
            )}

            <Box
              sx={{
                width: 65,
                height: 4,
                borderRadius: 5,
                backgroundColor: design.accentColor || SECONDARY,
                mt: 1,
              }}
            />
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 11 } }}>
        {/* ABOUT DESCRIPTION */}
        <Grid
          container
          spacing={{ xs: 5, md: 8 }}
          sx={{
            alignItems: "center",
          }}
        >
          {/* ABOUT TEXT */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{ order: { xs: 2, md: 1 } }}
          >
            <Box sx={{ maxWidth: 540, mx: { xs: "auto", md: 0 } }}>
              <Typography
                sx={{
                  ...sectionLabel,
                  color: design.aboutLabelColor || SECONDARY,
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                {about.aboutLabel}
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  color: design.aboutHeadingColor || PRIMARY,
                  fontWeight: 800,
                  fontSize: { xs: 27, md: 36 },
                  lineHeight: 1.35,
                  textAlign: { xs: "center", md: "left" },
                  mb: 3,
                }}
              >
                {about.aboutHeading}
              </Typography>

              <Typography
                sx={{
                  color: design.aboutDescriptionColor || TEXT,
                  fontSize: 15,
                  lineHeight: 2,
                  whiteSpace: "pre-line",
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                {about.description}
              </Typography>

              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  mt: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: {
                    xs: "center",
                    md: "flex-start",
                  },
                  flexWrap: "wrap",
                }}
              >
                <Box
                  sx={{
                    width: 35,
                    height: 3,
                    borderRadius: 5,
                    backgroundColor: design.accentColor || SECONDARY,
                  }}
                />

                <Typography
                  sx={{
                    color: design.aboutTaglineColor || PRIMARY,
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  {about.tagline}
                </Typography>

                <ArrowForward
                  sx={{
                    color: design.accentColor || SECONDARY,
                    fontSize: 18,
                  }}
                />
              </Stack>
            </Box>
          </Grid>

          {/* ABOUT IMAGE */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{ order: { xs: 1, md: 2 } }}
          >
            <Box
              sx={{
                position: "relative",
                maxWidth: 520,
                mx: "auto",
                px: { xs: 1, md: 2 },
                pb: 2,
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: 22,
                  right: 0,
                  width: "85%",
                  height: "88%",
                  borderRadius: 5,
                  backgroundColor: design.accentColor || "#D8B4FE",
                  transform: "rotate(4deg)",
                }}
              />

              {imageUrl ? (
                <Box
                  component="img"
                  src={imageUrl}
                  alt={about.title || "About our service"}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    height: { xs: 260, sm: 350, md: 400 },
                    objectFit: "cover",
                    display: "block",
                    borderRadius: 5,
                    boxShadow: "0 18px 45px rgba(88,28,135,0.16)",
                    transition: "transform 0.4s ease",
                    "&:hover": {
                      transform: "scale(1.02)",
                    },
                  }}
                />
              ) : (
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    height: { xs: 260, md: 400 },
                    borderRadius: 5,
                    backgroundColor:
                      design.iconBackgroundColor || LIGHT_PURPLE,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <School
                    sx={{
                      fontSize: 85,
                      color: design.iconColor || PRIMARY,
                    }}
                  />
                </Box>
              )}

              <Box
                sx={{
                  position: "absolute",
                  zIndex: 2,
                  bottom: 0,
                  left: { xs: 0, md: -15 },
                  maxWidth: "95%",
                  backgroundColor:
                    design.cardBackgroundColor || "#FFFFFF",
                  border: `1px solid ${
                    design.cardBorderColor || BORDER
                  }`,
                  borderRadius: 3,
                  px: 2,
                  py: 1.5,
                  boxShadow: "0 8px 25px rgba(88,28,135,0.10)",
                }}
              >
                <Stack
                  direction="row"
                  spacing={1.2}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <AutoAwesome
                    sx={{
                      color: design.iconColor || SECONDARY,
                      flexShrink: 0,
                    }}
                  />

                  <Typography
                    sx={{
                      color: design.aboutTaglineColor || PRIMARY,
                      fontWeight: 800,
                      fontSize: 12,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {about.tagline}
                  </Typography>
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* MISSION AND VISION */}
        <Box
          sx={{
            mt: { xs: 9, md: 14 },
          }}
        >
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography
              sx={{
                ...sectionLabel,
                color: design.purposeLabelColor || SECONDARY,
              }}
            >
              {about.purposeLabel}
            </Typography>

            <Typography
              variant="h3"
              sx={{
                ...headingStyle,
                color: design.purposeHeadingColor || PRIMARY,
              }}
            >
              {about.purposeHeading}
            </Typography>

            <Box
              sx={{
                width: 55,
                height: 4,
                backgroundColor: design.accentColor || SECONDARY,
                borderRadius: 5,
                mx: "auto",
                mt: 2,
              }}
            />
          </Box>

          <Grid
            container
            spacing={{ xs: 3, md: 3 }}
            sx={{
              alignItems: "stretch",
            }}
          >
            {/* MISSION */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex" }}>
              <Paper elevation={0} sx={purposeCard}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={{ xs: 1.5, sm: 2 }}
                  sx={{
                    mb: 2.5,
                    display: "flex",
                    alignItems: { xs: "center", sm: "center" },
                    textAlign: { xs: "center", sm: "left" },
                  }}
                >
                  <Box
                    sx={{
                      width: 55,
                      height: 55,
                      minWidth: 55,
                      flexShrink: 0,
                      borderRadius: 3,
                      backgroundColor:
                        design.iconBackgroundColor || LIGHT_PURPLE,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <TrackChanges
                      sx={{
                        color: design.iconColor || SECONDARY,
                        fontSize: 29,
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      color: design.missionTitleColor || PRIMARY,
                      fontWeight: 800,
                      fontSize: { xs: 20, sm: 22 },
                      overflowWrap: "anywhere",
                    }}
                  >
                    {about.missionTitle}
                  </Typography>
                </Stack>

                <Divider
                  sx={{
                    borderColor: design.dividerColor || BORDER,
                    mb: 2.5,
                  }}
                />

                <Typography
                  sx={{
                    color: design.missionTextColor || TEXT,
                    fontSize: 14.5,
                    lineHeight: 2,
                    whiteSpace: "pre-line",
                    overflowWrap: "anywhere",
                    textAlign: { xs: "center", sm: "left" },
                  }}
                >
                  {about.mission}
                </Typography>
              </Paper>
            </Grid>

            {/* VISION */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex" }}>
              <Paper elevation={0} sx={purposeCard}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={{ xs: 1.5, sm: 2 }}
                  sx={{
                    mb: 2.5,
                    display: "flex",
                    alignItems: { xs: "center", sm: "center" },
                    textAlign: { xs: "center", sm: "left" },
                  }}
                >
                  <Box
                    sx={{
                      width: 55,
                      height: 55,
                      minWidth: 55,
                      flexShrink: 0,
                      borderRadius: 3,
                      backgroundColor:
                        design.iconBackgroundColor || LIGHT_PURPLE,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Visibility
                      sx={{
                        color: design.iconColor || SECONDARY,
                        fontSize: 29,
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      color: design.visionTitleColor || PRIMARY,
                      fontWeight: 800,
                      fontSize: { xs: 20, sm: 22 },
                      overflowWrap: "anywhere",
                    }}
                  >
                    {about.visionTitle}
                  </Typography>
                </Stack>

                <Divider
                  sx={{
                    borderColor: design.dividerColor || BORDER,
                    mb: 2.5,
                  }}
                />

                <Typography
                  sx={{
                    color: design.visionTextColor || TEXT,
                    fontSize: 14.5,
                    lineHeight: 2,
                    whiteSpace: "pre-line",
                    overflowWrap: "anywhere",
                    textAlign: { xs: "center", sm: "left" },
                  }}
                >
                  {about.vision}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Container>

      {/* STATISTICS SECTION */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background:
            design.achievementsBackground ||
            "linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 55%, #DDD6FE 100%)",
          py: { xs: 7, md: 10 },
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
            <Typography
              sx={{
                ...sectionLabel,
                color: design.achievementsLabelColor || SECONDARY,
              }}
            >
              {about.achievementsLabel}
            </Typography>

            <Typography
              variant="h3"
              sx={{
                ...headingStyle,
                color: design.achievementsHeadingColor || PRIMARY,
                mb: 2,
              }}
            >
              {about.achievementsHeading}
            </Typography>

            <Typography
              sx={{
                color: design.achievementsDescriptionColor || TEXT,
                fontSize: 14.5,
                lineHeight: 1.9,
                maxWidth: 650,
                mx: "auto",
                px: { xs: 1, sm: 0 },
              }}
            >
              {about.achievementsDescription}
            </Typography>
          </Box>

          <Grid
            container
            spacing={{ xs: 1.5, sm: 2.5 }}
            sx={{
              alignItems: "stretch",
            }}
          >
            {statistics.map((item) => {
              const Icon = item.icon;

              return (
                <Grid
                  key={item.label}
                  size={{ xs: 6, md: 3 }}
                  sx={{ display: "flex" }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: {
                        xs: 1.5,
                        sm: 2.5,
                        md: 3,
                      },
                      width: "100%",
                      minWidth: 0,
                      minHeight: { xs: 165, sm: 190 },
                      height: "100%",
                      boxSizing: "border-box",
                      backgroundColor:
                        design.cardBackgroundColor || "#FFFFFF",
                      border: `1px solid ${
                        design.cardBorderColor || BORDER
                      }`,
                      borderRadius: { xs: 3, md: 4 },
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s ease",
                      overflow: "hidden",

                      "&:hover": {
                        transform: {
                          xs: "none",
                          md: "translateY(-7px)",
                        },
                        boxShadow:
                          "0 16px 35px rgba(88,28,135,0.12)",
                        borderColor: design.accentColor || "#C084FC",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: 43, sm: 55 },
                        height: { xs: 43, sm: 55 },
                        minWidth: { xs: 43, sm: 55 },
                        borderRadius: 3,
                        backgroundColor:
                          design.iconBackgroundColor || LIGHT_PURPLE,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: { xs: 1.5, sm: 2 },
                      }}
                    >
                      <Icon
                        sx={{
                          color: design.iconColor || SECONDARY,
                          fontSize: { xs: 23, sm: 29 },
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        color: design.statisticsNumberColor || PRIMARY,
                        fontSize: {
                          xs: 22,
                          sm: 27,
                          md: 32,
                        },
                        fontWeight: 900,
                        lineHeight: 1.3,
                        mb: 1,
                        maxWidth: "100%",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {item.value ?? 0}+
                    </Typography>

                    <Divider
                      sx={{
                        width: 35,
                        mx: "auto",
                        mb: 1.5,
                        borderColor: design.dividerColor || "#D8B4FE",
                        borderBottomWidth: 2,
                      }}
                    />

                    <Typography
                      sx={{
                        color: design.statisticsLabelColor || TEXT,
                        fontSize: {
                          xs: 10.5,
                          sm: 12,
                          md: 13,
                        },
                        fontWeight: 600,
                        lineHeight: 1.5,
                        overflowWrap: "anywhere",
                        wordBreak: "normal",
                        maxWidth: "100%",
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default About;
