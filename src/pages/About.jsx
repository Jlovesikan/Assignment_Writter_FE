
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
} from "@mui/icons-material";

import { getAbout } from "../services/aboutService";

const PRIMARY = "#581C87";
const SECONDARY = "#9333EA";
const PAGE_BG = "#FAF7FF";
const LIGHT_PURPLE = "#F3E8FF";
const TEXT = "#6B6375";

const About = () => {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch About Data From Backend
  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const data = await getAbout();

        console.log("About API Response:", data);
        console.log("About Data:", data.getabout);

        if (data.success && data.getabout?.length > 0) {
          // Get active About section
          const activeAbout = data.getabout.find(
            (item) => item.isActive === true
          );

          setAbout(activeAbout || null);
        } else {
          setAbout(null);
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
          bgcolor: PAGE_BG,
        }}
      >
        <CircularProgress sx={{ color: PRIMARY }} />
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

  // Statistics From Backend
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

  // Section Label Style
  const sectionLabel = {
    color: "#9333EA",
    fontWeight: 700,
    letterSpacing: 2,
    mb: 2,
    textAlign: "center",
  };

  // Heading Style
  const headingStyle = {
    color: PRIMARY,
    fontWeight: 600,
    fontSize: { xs: 27, md: 34 },
    lineHeight: 1.35,
    textAlign:"center",
  };

  return (
    <Box
      sx={{
        bgcolor: PAGE_BG,
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Hero Section */}
      <Box
        sx={{
          background:"linear-gradient(135deg, #E9D5FF, #C084FC)",
          py: { xs: 8, md: 10 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Box sx={{
             textAlign: "center",

             }}>
            <Typography sx={sectionLabel}>
              {about.heroLabel}
            </Typography>

            <Typography
              variant="h2"
              sx={{
                color: PRIMARY,
                 fontWeight: 800,
                fontSize: { xs: "2rem", md: "3.2rem" },
                mb: 2,
              }}
            >
              {about.title}
            </Typography>

            {about.subtitle && (
              <Typography
                sx={{
                 color: "#6B6375",
                  maxWidth: "650px",
                  mx: "auto",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.95rem", md: "1.05rem" },
                }}
              >
                {about.subtitle}
              </Typography>
            )}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        {/* About Description */}
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
         
        >
          <Grid size={{ xs: 12, md: 6 }}
           sx={{
              minWidth: 0,
              order: { xs: 2, md: 1 },
            }}
          >
            <Typography sx={sectionLabel}>
              {about.aboutLabel}
            </Typography>

            <Typography
              variant="h3"
              sx={{
                ...headingStyle,
                mb: 3.5,
              }}
            >
              {about.aboutHeading}
            </Typography>

            <Typography
              sx={{
                color: TEXT,
                fontSize: 15,
                lineHeight: 2,
                whiteSpace: "pre-line",
                textAlign:"center"
              }}
            >
              {about.description}
            </Typography>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{ 
                mt: 5 ,
                alignItems:"center"
              }}
            >
              <Box
                sx={{
                  width: 35,
                  height: 2,
                  bgcolor: SECONDARY,
                }}
              />

              <Typography
                sx={{
                  color: PRIMARY,
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                {about.tagline}
              </Typography>

              <ArrowForward
                sx={{ color: SECONDARY, fontSize: 17 }}
              />
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}
           sx={{
            minWidth: 0,
            order: { xs: 1, md: 2 },
          }}
          >
            <Box
              sx={{
                position: "relative",
                pl: { xs: 0, md: 2 },
                pb: { xs: 0, md: 2 },
                
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  right: 0,
                  bottom: 0,
                  width: "75%",
                  height: "75%",
                  display: { xs: "none", md: "block" },
                }}
              />

              {imageUrl ? (
                <Box
                  component="img"
                  src={imageUrl}
                  alt={about.title || "About our service"}
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    height: { xs: 260, md: 300 },
                    objectFit: "cover",
                    display: "block",
                    
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    height: { xs: 260, md: 390 },
                    bgcolor: LIGHT_PURPLE,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <School
                    sx={{ fontSize: 85, color: PRIMARY }}
                  />
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>

        {/* Mission and Vision */}
        <Box sx={{ mt: { xs: 10, md: 13 } }}>
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography sx={sectionLabel}>
              {about.purposeLabel}
            </Typography>

            <Typography variant="h3" sx={headingStyle}>
              {about.purposeHeading}
            </Typography>
          </Box>

          <Grid container spacing={2}>
            {/* Mission */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  height: {md:"100%",xs:"80%"},
                  bgcolor: "#FFFFFF",
                  border: "1px solid #EDE4F5",
                  borderRadius: 0,
                  transition: "0.25s ease",
                  "&:hover": {
                    borderColor: "#D8B4FE",
                    boxShadow:
                      "0 8px 25px rgba(88,28,135,0.06)",
                  },
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{
                     mb: 2.5,
                     alignItems:"center"
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: LIGHT_PURPLE,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <TrackChanges
                      sx={{ color: PRIMARY, fontSize: 26 }}
                    />
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      color: PRIMARY,
                      fontWeight: 600,
                      fontSize: 21,
                    }}
                  >
                    {about.missionTitle}
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    color: TEXT,
                    fontSize: 14.5,
                    lineHeight: 2,
                    whiteSpace: "pre-line",
                  }}
                >
                  {about.mission}
                </Typography>
              </Paper>
            </Grid>

            {/* Vision */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                   height: {md:"100%",xs:"80%"},
                  bgcolor: "#FFFFFF",
                  border: "1px solid #EDE4F5",
                  borderRadius: 0,
                  transition: "0.25s ease",
                  "&:hover": {
                    borderColor: "#D8B4FE",
                    boxShadow:
                      "0 8px 25px rgba(88,28,135,0.06)",
                  },
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{
                     mb: 2.5, 
                     alignItems:"center"
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: LIGHT_PURPLE,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Visibility
                      sx={{ color: PRIMARY, fontSize: 26 }}
                    />
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      color: PRIMARY,
                      fontWeight: 600,
                      fontSize: 21,
                    }}
                  >
                    {about.visionTitle}
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    color: TEXT,
                    fontSize: 14.5,
                    lineHeight: 2,
                    whiteSpace: "pre-line",
                  }}
                >
                  {about.vision}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Container>

      {/* Statistics Section */}
      
        <Container
          maxWidth="lg"
          sx={{
            bgcolor: "#F0E4FC",
            paddingTop:5,
            paddingBottom:{md:0,xs:5},
            marginTop:3,
            marginBottom:{md:9,xs:0}
          }}
        >
          <Box sx={{ textAlign: "center", mb:5 }}>
            <Typography sx={sectionLabel}>
              {about.achievementsLabel}
            </Typography>

            <Typography
              variant="h3"
              sx={{
                ...headingStyle,
                mb: 1.5,
              }}
            >
              {about.achievementsHeading}
            </Typography>

            <Typography
              sx={{
                color: "#766384",
                fontSize: 14,
                lineHeight: 1.8,
              }}
            >
              {about.achievementsDescription}
            </Typography>
          </Box>

          <Grid container spacing={2}>
            {statistics.map((item) => {
              const Icon = item.icon;

              return (
                <Grid
                  key={item.label}
                  size={{ xs: 6, md: 3 }}
                >
                  <Paper
                    elevation={1}
                    sx={{
                      p: { xs: 2, md: 3 },
                      height: {md:"90%",xs:"80%"},
                     minHeight:165,
                      bgcolor: "#FFFFFF",
                      border: "1px solid #EDE4F5",
                      borderRadius: 0,
                      textAlign: "center",
                      transition: "0.25s ease",
                      "&:hover": {
                        borderColor: "#D8B4FE",
                        transform: "translateY(-4px)",
                        boxShadow:
                          "0 8px 20px rgba(88,28,135,0.06)",
                      },
                    }}
                  >
                    <Icon
                      sx={{
                        color: SECONDARY,
                        fontSize: 29,
                        mb: 1.5,
                      }}
                    />

                    <Typography
                      sx={{
                        color: PRIMARY,
                        fontSize: { xs: 25, md: 30 },
                        fontWeight: 600,
                        lineHeight: 1.3,
                        mb: 1,
                      }}
                    >
                      {item.value ?? 0}+
                    </Typography>

                    <Divider
                      sx={{
                        width: 30,
                        mx: "auto",
                        mb: 1.5,
                        borderColor: "#D8B4FE",
                      }}
                    />

                    <Typography
                      sx={{
                        color: TEXT,
                        fontSize: { xs: 11, md: 13 },
                        fontWeight: 400,
                        lineHeight: 1.5,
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
  );
};

export default About;
