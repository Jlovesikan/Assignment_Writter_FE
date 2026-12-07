
import { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Typography,
  CircularProgress,
} from "@mui/material";

import {
  AutoAwesome,
  ArrowOutward,
} from "@mui/icons-material";

import {
  getServices,
  getServiceSection,
} from "../../services/serviceService.js";

const ServicesSection = () => {
  const [services, setServices] = useState([]);
  const [section, setSection] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        const [servicesData, sectionData] = await Promise.all([
          getServices(),
          getServiceSection(),
        ]);

        setServices(
          servicesData.services || servicesData.data || []
        );

        setSection(sectionData.serviceSection || {});
      } catch (error) {
        console.error("Error fetching service data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServiceData();
  }, []);

  const getImageUrl = (image) => {
    if (!image) return "";

    const formattedImage = image.replace(/\\/g, "/");

    return `http://localhost:5000/${formattedImage}`;
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, sm: 9, md: 12 },
        background: `linear-gradient(145deg, ${
          section.backgroundGradientStart || "#FAF7FF"
        } 0%, ${
          section.backgroundGradientMiddle || "#F3E8FF"
        } 48%, ${
          section.backgroundGradientEnd || "#FAF7FF"
        } 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Decorations */}
      <Box
        sx={{
          position: "absolute",
          top: 40,
          left: -100,
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: section.decorationColor
            ? `${section.decorationColor}1A`
            : "rgba(192, 132, 252, 0.10)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          bottom: 20,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: section.decorationSecondaryColor
            ? `${section.decorationSecondaryColor}14`
            : "rgba(147, 51, 234, 0.08)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>

        {/* Section Heading */}
        <Box
          sx={{
            textAlign: "center",
            maxWidth: 720,
            mx: "auto",
            mb: { xs: 5, md: 7 },
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 0.8,
              borderRadius: 10,
              backgroundColor: section.backgroundColor || "#F3E8FF",
              border: `1px solid ${
                section.cardBorderColor || "#E9D5FF"
              }`,
              mb: 2.5,
            }}
          >
            <AutoAwesome
              sx={{
                fontSize: 17,
                color: section.sectionHighlightColor || "#9333EA",
              }}
            />

            <Typography
              sx={{
                color: section.sectionLabelColor || "#7E22CE",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: 1.3,
              }}
            >
              {section.sectionLabel || "WHAT WE OFFER"}
            </Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              color: section.sectionTitleColor || "#3B0764",
              fontWeight: 800,
              fontSize: {
                xs: "2rem",
                sm: "2.5rem",
                md: "3rem",
              },
              lineHeight: 1.2,
              fontFamily: "var(--heading)",
              mb: 2,
            }}
          >
            {section.sectionTitle || "Our Professional"}{" "}
            <Box
              component="span"
              sx={{
                color: section.sectionHighlightColor || "#9333EA",
              }}
            >
              {section.sectionHighlight || "Services"}
            </Box>
          </Typography>

          <Typography
            sx={{
              color: section.sectionDescriptionColor || "#806B91",
              fontSize: {
                xs: "0.95rem",
                sm: "1.05rem",
              },
              lineHeight: 1.8,
              fontFamily: "var(--sans)",
            }}
          >
            {section.sectionDescription ||
              "Professional academic writing services tailored to your needs. We are committed to delivering quality work with care and dedication."}
          </Typography>

          <Box
            sx={{
              width: 65,
              height: 4,
              borderRadius: 5,
              background: `linear-gradient(90deg, ${
                section.dividerStartColor || "#9333EA"
              }, ${
                section.dividerEndColor || "#C084FC"
              })`,
              mx: "auto",
              mt: 3,
            }}
          />
        </Box>

        {/* Loading State */}
        {loading && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              py: 7,
              gap: 2,
            }}
          >
            <CircularProgress
              size={38}
              thickness={4}
              sx={{ color: "#9333EA" }}
            />

            <Typography sx={{ color: "#806B91" }}>
              Loading services...
            </Typography>
          </Box>
        )}

        {/* Empty State */}
        {!loading && services.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              py: 7,
              px: 2,
              borderRadius: 4,
              backgroundColor: "rgba(255,255,255,0.7)",
              border: "1px solid #E9D5FF",
            }}
          >
            <Typography
              sx={{
                color: "#581C87",
                fontWeight: 700,
                fontSize: "1.1rem",
              }}
            >
              No Services Available
            </Typography>

            <Typography sx={{ color: "#806B91", mt: 1 }}>
              Our services will be available soon.
            </Typography>
          </Box>
        )}

        {/* Services Cards */}
        {!loading && services.length > 0 && (
          <Grid container spacing={{ xs: 3, md: 3.5 }}>
            {services.map((service) => (
              <Grid
                key={service._id}
                size={{ xs: 12, sm: 6, md: 4 }}
              >
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    p: 1.2,
                    borderRadius: 4,
                    background: `linear-gradient(145deg, ${
                      section.cardBackgroundColor || "#FFFFFF"
                    } 0%, ${
                      section.cardGradientEndColor || "#FCF9FF"
                    } 100%)`,
                    border: `1px solid ${
                      section.cardBorderColor || "#E9D5FF"
                    }`,
                    boxShadow:
                      "0 8px 28px rgba(88, 28, 135, 0.06)",
                    transition: "all 0.35s ease",
                    overflow: "hidden",

                    "&:hover": {
                      transform: "translateY(-9px)",
                      borderColor:
                        section.cardHoverBorderColor || "#C084FC",
                      boxShadow:
                        "0 20px 45px rgba(88, 28, 135, 0.13)",
                    },

                    "&:hover .service-image": {
                      transform: "scale(1.045)",
                    },

                    "&:hover .service-arrow": {
                      backgroundColor:
                        section.cardHoverBackgroundColor || "#9333EA",
                      color:
                        section.cardArrowHoverColor || "#FFFFFF",
                      transform: "translate(3px, -3px)",
                    },
                  }}
                >
                  {/* Service Image */}
                  {service.image && (
                    <Box
                      sx={{
                        height: {
                          xs: 210,
                          sm: 200,
                          md: 205,
                        },
                        borderRadius: 3,
                        overflow: "hidden",
                        position: "relative",
                        backgroundColor:
                          section.imageBackgroundColor || "#F3E8FF",
                      }}
                    >
                      <CardMedia
                        component="img"
                        className="service-image"
                        image={getImageUrl(service.image)}
                        alt={service.title || "Service"}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.5s ease",
                        }}
                      />

                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(180deg, transparent 65%, rgba(45, 10, 70, 0.15) 100%)",
                          pointerEvents: "none",
                        }}
                      />
                    </Box>
                  )}

                  {/* Service Content */}
                  <CardContent
                    sx={{
                      px: { xs: 1.5, sm: 2 },
                      pt: 2.5,
                      pb: 2.5,
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: 1,
                        mb: 1.5,
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          color: section.cardTitleColor || "#581C87",
                          fontWeight: 750,
                          fontSize: {
                            xs: "1.15rem",
                            sm: "1.25rem",
                          },
                          lineHeight: 1.4,
                          fontFamily: "var(--heading)",
                        }}
                      >
                        {service.title}
                      </Typography>

                      <Box
                        className="service-arrow"
                        sx={{
                          minWidth: 34,
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: section.cardArrowColor || "#9333EA",
                          backgroundColor:
                            section.cardArrowBackgroundColor || "#F3E8FF",
                          transition: "all 0.3s ease",
                        }}
                      >
                        <ArrowOutward sx={{ fontSize: 19 }} />
                      </Box>
                    </Box>

                    <Typography
                      sx={{
                        color:
                          section.cardDescriptionColor || "#806B91",
                        fontSize: "0.93rem",
                        lineHeight: 1.8,
                        fontFamily: "var(--sans)",
                        flexGrow: 1,
                        display: "-webkit-box",
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {service.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default ServicesSection;
