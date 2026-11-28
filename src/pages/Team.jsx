
import { useEffect, useState } from "react";

import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Skeleton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Fade,
} from "@mui/material";

import {
  Facebook,
  LinkedIn,
  Twitter,
  Instagram,
  Groups,
  ArrowForward,
  Close,
  AutoAwesome,
} from "@mui/icons-material";

import getTeam from "../services/teamService";
import { IMAGE_BASE_URL } from "../services/api";

const PRIMARY = "#581C87";
const SECONDARY = "#9333EA";
const ACCENT = "#A855F7";
const PAGE_BG = "#FAF5FF";
const LIGHT_PURPLE = "#EDE9FE";
const BORDER = "#DDD6FE";
const TEXT = "#6B6375";

const Team = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedMember, setSelectedMember] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getTeam();

        if (data.success) {
          setTeam(Array.isArray(data.getteam) ? data.getteam : []);
        } else {
          setError("Unable to load team members");
        }
      } catch {
        setError("Unable to load team members");
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  const getImageUrl = (image) => {
    if (!image) return "/placeholder-team.jpg";

    return `${IMAGE_BASE_URL}/${image.replace(/\\/g, "/")}`;
  };

  const openMemberDetails = (member) => {
    setSelectedMember(member);
    setOpenDialog(true);
  };

  const closeMemberDetails = () => {
    setOpenDialog(false);
  };

  const socialLinks = (member) => (
    <>
      {member.facebook && (
        <IconButton
          component="a"
          href={member.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          onClick={(event) => event.stopPropagation()}
          sx={{
            color: "#A855F7",
            backgroundColor: "#F3E8FF",
            transition: "all 0.3s ease",
            "&:hover": {
              color: "#FFFFFF",
              backgroundColor: "#1877F2",
              transform: "translateY(-4px)",
            },
          }}
        >
          <Facebook />
        </IconButton>
      )}

      {member.linkedin && (
        <IconButton
          component="a"
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          onClick={(event) => event.stopPropagation()}
          sx={{
            color: "#A855F7",
            backgroundColor: "#F3E8FF",
            transition: "all 0.3s ease",
            "&:hover": {
              color: "#FFFFFF",
              backgroundColor: "#0A66C2",
              transform: "translateY(-4px)",
            },
          }}
        >
          <LinkedIn />
        </IconButton>
      )}

      {member.twitter && (
        <IconButton
          component="a"
          href={member.twitter}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter"
          onClick={(event) => event.stopPropagation()}
          sx={{
            color: "#A855F7",
            backgroundColor: "#F3E8FF",
            transition: "all 0.3s ease",
            "&:hover": {
              color: "#FFFFFF",
              backgroundColor: "#1DA1F2",
              transform: "translateY(-4px)",
            },
          }}
        >
          <Twitter />
        </IconButton>
      )}

      {member.instagram && (
        <IconButton
          component="a"
          href={member.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          onClick={(event) => event.stopPropagation()}
          sx={{
            color: "#A855F7",
            backgroundColor: "#F3E8FF",
            transition: "all 0.3s ease",
            "&:hover": {
              color: "#FFFFFF",
              background:
                "linear-gradient(45deg, #FCAF45, #DD2A7B, #8134AF)",
              transform: "translateY(-4px)",
            },
          }}
        >
          <Instagram />
        </IconButton>
      )}
    </>
  );

  return (
    <Box
      sx={{
        backgroundColor: PAGE_BG,
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 45%, #C084FC 100%)",
          py: { xs: 8, sm: 10, md: 12 },
        }}
      >
        {/* Decorative Circles */}
        <Box
          sx={{
            position: "absolute",
            width: { xs: 180, md: 300 },
            height: { xs: 180, md: 300 },
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.20)",
            top: -100,
            left: -70,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: { xs: 200, md: 350 },
            height: { xs: 200, md: 350 },
            borderRadius: "50%",
            backgroundColor: "rgba(147,51,234,0.10)",
            bottom: -180,
            right: -70,
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Box
            sx={{
              maxWidth: 800,
              mx: "auto",
              textAlign: "center",
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                px: 2.5,
                py: 1,
                borderRadius: 10,
                backgroundColor: "rgba(255,255,255,0.65)",
                border: "1px solid rgba(255,255,255,0.8)",
                mb: 3,
              }}
            >
              <Groups sx={{ color: SECONDARY, fontSize: 19 }} />

              <Typography
                sx={{
                  color: SECONDARY,
                  fontSize: "0.78rem",
                  fontWeight: 800,
                  letterSpacing: 2,
                }}
              >
                OUR TEAM
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                color: PRIMARY,
                fontWeight: 800,
                fontSize: {
                  xs: "2.2rem",
                  sm: "2.8rem",
                  md: "3.6rem",
                },
                lineHeight: 1.2,
                mb: 2.5,
              }}
            >
              Meet Our Expert Team
            </Typography>

            <Typography
              sx={{
                color: "#685477",
                maxWidth: 680,
                mx: "auto",
                fontSize: { xs: "0.95rem", md: "1.08rem" },
                lineHeight: 1.9,
              }}
            >
              Meet the dedicated professionals behind our assignment
              writing website. Our team works together to deliver
              quality academic support and reliable service.
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                mt: 4,
              }}
            >
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 3,
                  py: 1.4,
                  borderRadius: 3,
                  backgroundColor: "rgba(255,255,255,0.45)",
                  border: "1px solid rgba(255,255,255,0.7)",
                }}
              >
                <AutoAwesome sx={{ color: PRIMARY, fontSize: 19 }} />

                <Typography
                  sx={{
                    color: PRIMARY,
                    fontWeight: 700,
                    fontSize: "0.9rem",
                  }}
                >
                  Dedicated to Quality & Excellence
                </Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Team Members Section */}
      <Box
        sx={{
          py: { xs: 7, md: 11 },
        }}
      >
        <Container maxWidth="lg">
          {/* Section Heading */}
          <Box
            sx={{
              textAlign: "center",
              maxWidth: 720,
              mx: "auto",
              mb: { xs: 4, md: 6 },
            }}
          >
            <Typography
              sx={{
                color: SECONDARY,
                fontWeight: 800,
                letterSpacing: 2,
                fontSize: "0.8rem",
                mb: 1.5,
              }}
            >
              THE PEOPLE BEHIND OUR SUCCESS
            </Typography>

            <Typography
              variant="h3"
              sx={{
                color: PRIMARY,
                fontWeight: 800,
                fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.7rem" },
                mb: 2,
              }}
            >
              The People Who Make It Happen
            </Typography>

            <Typography
              sx={{
                color: TEXT,
                fontSize: { xs: "0.9rem", md: "1rem" },
                lineHeight: 1.9,
              }}
            >
              Our talented professionals bring knowledge, dedication,
              and experience to provide excellent academic support
              and a reliable experience for every student.
            </Typography>

            <Box
              sx={{
                width: 75,
                height: 5,
                borderRadius: 5,
                background:
                  "linear-gradient(90deg, #A855F7, #D8B4FE)",
                mx: "auto",
                mt: 3,
              }}
            />
          </Box>

          {/* Loading Skeleton */}
          {loading ? (
            <Grid container spacing={3}>
              {[1, 2, 3].map((item) => (
                <Grid key={item} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card
                    sx={{
                      borderRadius: 4,
                      overflow: "hidden",
                      backgroundColor: "#FFFFFF",
                      border: `1px solid ${BORDER}`,
                    }}
                  >
                    <Skeleton
                      variant="rectangular"
                      height={280}
                      animation="wave"
                    />

                    <CardContent sx={{ p: 3, textAlign: "center" }}>
                      <Skeleton
                        variant="text"
                        width="65%"
                        height={35}
                        sx={{ mx: "auto" }}
                      />

                      <Skeleton
                        variant="text"
                        width="45%"
                        height={25}
                        sx={{ mx: "auto", mb: 2 }}
                      />

                      <Skeleton
                        variant="text"
                        width="90%"
                        height={22}
                        sx={{ mx: "auto" }}
                      />

                      <Skeleton
                        variant="text"
                        width="75%"
                        height={22}
                        sx={{ mx: "auto" }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : error ? (
            /* Error State */
            <Box
              sx={{
                textAlign: "center",
                py: 7,
                px: 2,
                backgroundColor: "#FFFFFF",
                border: `1px solid ${BORDER}`,
                borderRadius: 4,
              }}
            >
              <Typography
                sx={{
                  color: PRIMARY,
                  fontWeight: 800,
                  fontSize: "1.2rem",
                  mb: 1,
                }}
              >
                Oops! Something went wrong.
              </Typography>

              <Typography sx={{ color: TEXT, mb: 3 }}>
                {error}
              </Typography>

              <Button
                variant="contained"
                onClick={() => window.location.reload()}
                sx={{
                  px: 3,
                  py: 1.2,
                  borderRadius: 2.5,
                  backgroundColor: ACCENT,
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: SECONDARY,
                  },
                }}
              >
                Try Again
              </Button>
            </Box>
          ) : team.length === 0 ? (
            /* Empty State */
            <Box
              sx={{
                textAlign: "center",
                py: 7,
                px: 2,
                borderRadius: 4,
                backgroundColor: "#FFFFFF",
                border: `1px solid ${BORDER}`,
              }}
            >
              <Groups
                sx={{
                  fontSize: 55,
                  color: "#C084FC",
                  mb: 1,
                }}
              />

              <Typography
                sx={{
                  color: PRIMARY,
                  fontWeight: 700,
                  fontSize: "1.15rem",
                  mb: 1,
                }}
              >
                Our Team Is Growing!
              </Typography>

              <Typography sx={{ color: TEXT }}>
                No team members are available at the moment.
              </Typography>
            </Box>
          ) : (
            /* Team Cards */
            <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
              {team.map((member) => (
                <Grid
                  key={member._id}
                  size={{ xs: 12, sm: 6, md: 4 }}
                >
                  <Card
                    onClick={() => openMemberDetails(member)}
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: 4,
                      overflow: "hidden",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #F0E7FA",
                      boxShadow: "0 5px 25px rgba(88,28,135,0.06)",
                      cursor: "pointer",
                      transition: "all 0.35s ease",
                      "&:hover": {
                        transform: "translateY(-9px)",
                        borderColor: "#D8B4FE",
                        boxShadow:
                          "0 18px 40px rgba(88,28,135,0.14)",
                      },
                    }}
                  >
                    {/* Member Image */}
                    <Box
                      sx={{
                        position: "relative",
                        overflow: "hidden",
                        height: { xs: 250, sm: 260, md: 280 },
                        backgroundColor: LIGHT_PURPLE,
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={getImageUrl(member.image)}
                        alt={member.name}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.5s ease",
                          "&:hover": {
                            transform: "scale(1.07)",
                          },
                        }}
                      />

                      <Box
                        sx={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: "35%",
                          background:
                            "linear-gradient(to top, rgba(35,10,55,0.28), transparent)",
                          pointerEvents: "none",
                        }}
                      />
                    </Box>

                    {/* Member Details */}
                    <CardContent
                      sx={{
                        p: 3,
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          color: PRIMARY,
                          fontWeight: 800,
                          fontSize: "1.2rem",
                          mb: 0.7,
                        }}
                      >
                        {member.name}
                      </Typography>

                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          alignSelf: "center",
                          px: 2,
                          py: 0.7,
                          borderRadius: 5,
                          backgroundColor: LIGHT_PURPLE,
                          mb: 2,
                        }}
                      >
                        <Typography
                          sx={{
                            color: SECONDARY,
                            fontWeight: 700,
                            fontSize: "0.82rem",
                          }}
                        >
                          {member.designation}
                        </Typography>
                      </Box>

                      <Typography
                        sx={{
                          color: TEXT,
                          fontSize: "0.9rem",
                          lineHeight: 1.85,
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          mb: 2.5,
                          flexGrow: 1,
                        }}
                      >
                        {member.bio}
                      </Typography>

                      {/* Social Media */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 1.2,
                          pt: 2,
                          borderTop: `1px solid ${BORDER}`,
                        }}
                      >
                        {socialLinks(member)}
                      </Box>

                      <Button
                        endIcon={<ArrowForward />}
                        onClick={(event) => {
                          event.stopPropagation();
                          openMemberDetails(member);
                        }}
                        sx={{
                          color: SECONDARY,
                          fontWeight: 700,
                          textTransform: "none",
                          mt: 1.5,
                          "&:hover": {
                            color: PRIMARY,
                            backgroundColor: LIGHT_PURPLE,
                          },
                        }}
                      >
                        View Profile
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>

      {/* Team Member Details Dialog */}
      <Dialog
        open={openDialog}
        onClose={closeMemberDetails}
        maxWidth="sm"
        fullWidth
        slots={{
          transition: Fade,
        }}
        slotProps={{
          paper: {
            sx: {
              borderRadius: 4,
              overflow: "hidden",
              backgroundColor: PAGE_BG,
              border: `1px solid ${BORDER}`,
              boxShadow: "0 20px 55px rgba(88,28,135,0.18)",
            },
          },
        }}
      >
        {/* Dialog Header */}
        <DialogTitle
          sx={{
            background:
              "linear-gradient(135deg, #E9D5FF, #C084FC)",
            color: PRIMARY,
            fontWeight: 800,
            py: 2.5,
            position: "relative",
          }}
        >
          Team Member Profile

          <IconButton
            onClick={closeMemberDetails}
            sx={{
              position: "absolute",
              right: 2,
              top: 17,
              color: PRIMARY,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.45)",
              },
            }}
          >
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ px: { xs: 2.5, sm: 4 }, py: 3 }}>
          {selectedMember && (
            <>
              {/* Profile Image */}
              <Avatar
                src={getImageUrl(selectedMember.image)}
                alt={selectedMember.name}
                sx={{
                  width: 135,
                  height: 135,
                  mx: "auto",
                  my: 2,
                  border: "5px solid #FFFFFF",
                  boxShadow: "0 5px 22px rgba(88,28,135,0.15)",
                  backgroundColor: LIGHT_PURPLE,
                }}
              />

              {/* Name */}
              <Typography
                variant="h5"
                sx={{
                  color: PRIMARY,
                  fontWeight: 800,
                  textAlign: "center",
                  mb: 1,
                }}
              >
                {selectedMember.name}
              </Typography>

              {/* Designation */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  mb: 2.5,
                }}
              >
                <Box
                  sx={{
                    backgroundColor: LIGHT_PURPLE,
                    px: 2.5,
                    py: 0.8,
                    borderRadius: 5,
                  }}
                >
                  <Typography
                    sx={{
                      color: SECONDARY,
                      fontWeight: 700,
                      fontSize: "0.9rem",
                    }}
                  >
                    {selectedMember.designation}
                  </Typography>
                </Box>
              </Box>

              {/* Bio */}
              <Box
                sx={{
                  backgroundColor: "#FFFFFF",
                  border: `1px solid ${BORDER}`,
                  borderRadius: 3,
                  p: 2.5,
                }}
              >
                <Typography
                  sx={{
                    color: PRIMARY,
                    fontWeight: 800,
                    textAlign: "center",
                    mb: 1,
                  }}
                >
                  About
                </Typography>

                <Typography
                  sx={{
                    color: TEXT,
                    fontSize: "0.93rem",
                    lineHeight: 1.9,
                    textAlign: "center",
                    whiteSpace: "pre-line",
                  }}
                >
                  {selectedMember.bio}
                </Typography>
              </Box>

              {/* Social Links */}
              <Typography
                sx={{
                  color: PRIMARY,
                  fontWeight: 700,
                  textAlign: "center",
                  mt: 3,
                  mb: 1.5,
                }}
              >
                Connect With Me
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 1.5,
                }}
              >
                {socialLinks(selectedMember)}
              </Box>
            </>
          )}
        </DialogContent>

        <DialogActions
          sx={{
            justifyContent: "center",
            px: 3,
            pb: 3,
          }}
        >
          <Button
            onClick={closeMemberDetails}
            variant="contained"
            sx={{
              minWidth: 120,
              py: 1,
              borderRadius: 2.5,
              backgroundColor: ACCENT,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                backgroundColor: SECONDARY,
              },
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Team;
