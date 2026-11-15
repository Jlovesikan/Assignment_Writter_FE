
import { useEffect, useState } from "react";
import { Box, Button, Container, Typography } from "@mui/material";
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

  if (loading) {
    return (
      <Typography sx={{ textAlign: "center", py: 4 }}>
        Loading CTA...
      </Typography>
    );
  }

  if (!cta) {
    return (
      <Typography sx={{ textAlign: "center", py: 4 }}>
        No CTA available at the moment.
      </Typography>
    );
  }

  return (
    <Box
      component="section"
      sx={{
        py: {
          xs: 7,
          sm: 8,
          md: 10,
        },
        px: {
          xs: 2,
          sm: 3,
        },
        background: cta.backgroundColor,
      }}
    >
      <Container maxWidth="md">
        <Box sx={{ textAlign: "center" }}>
          <Typography
            component="h2"
            sx={{
              color: cta.headingColor,
              fontWeight: 700,
              fontSize: {
                xs: "1.8rem",
                sm: "2.2rem",
                md: "2.6rem",
              },
              lineHeight: 1.2,
              mb: 2,
            }}
          >
            {cta.heading}
          </Typography>

          <Typography
            sx={{
              color: cta.descriptionColor,
              fontSize: {
                xs: "0.9rem",
                sm: "1rem",
              },
              lineHeight: 1.7,
              maxWidth: 600,
              mx: "auto",
              mb: 4,
            }}
          >
            {cta.description}
          </Typography>

          <Button
            component={Link}
            to={cta.buttonLink}
            variant="contained"
            sx={{
              bgcolor: cta.buttonBackgroundColor,
              color: cta.buttonTextColor,
              px: {
                xs: 3,
                sm: 4,
              },
              py: 1.2,
              borderRadius: 0,
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "none",

              "&:hover": {
                bgcolor: cta.buttonHoverBackgroundColor,
                color: cta.buttonHoverTextColor,
                boxShadow: "none",
              },
            }}
          >
            {cta.buttonText}
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default CTA;
