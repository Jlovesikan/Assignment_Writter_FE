import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Typography,
} from "@mui/material";

import { getServices } from "../../services/serviceService.js";


const ServicesSection =()=>{

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices();

        setServices(data.services || data.data || []);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };


    fetchServices();
  }, []);

   return (
    <Box>
      {/* Services Section */}
      <Box
        sx={{
          py: {
            xs: 6,
            sm: 7,
            md: 9,
          },
         background: "linear-gradient(145deg, #F5EDFF 0%, #E9D5FF 50%, #F8F3FF 100%)",
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            sx={{
              textAlign: "center",
              color: "#3B0764",
              fontWeight: 700,
              fontSize: {
                xs: "2rem",
                sm: "2.25rem",
                md: "2.5rem",
              },
              mb: 1,
              fontFamily: "var(--heading)",
            }}
          >
            Our Services
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              color: "#9333EA",
              fontSize: {
                xs: "0.95rem",
                sm: "1rem",
              },
             
              fontFamily: "var(--sans)",
            }}
          >
            Professional academic writing services tailored to your needs.
          </Typography>

            <Box
            sx={{
              width: 75,
              height: 4,
              borderRadius: 5,
              background: "linear-gradient(90deg, #9333EA, #C084FC)",
              mx: "auto",
              mt: 2.5,
               mb: 5,
            }}
          />

          {/* Loading */}
          {loading && (
            <Typography
              sx={{
                textAlign: "center",
                color: "#6B21A8",
              }}
            >
              Loading services...
            </Typography>
          )}

          {/* No Services */}
          {!loading && services.length === 0 && (
            <Typography
              sx={{
                textAlign: "center",
                color: "#6B21A8",
              }}
            >
              No services available.
            </Typography>
          )}

          {/* Services */}
          {!loading && services.length > 0 && (
            <Grid container spacing={3}>
              {services.map((service) => (
                <Grid
                  size={{
                  xs:12,
                  sm:6,
                  md:4
                  }}
                  sx={{
                    px:{md:3,xs:5},

                  }}
                  key={service._id}
                >
                  <Card
                    sx={{
                      height: "100%",
                      width: "100%",
                      border: "1px solid rgba(168, 85, 247, 0.18)",
                      background: "linear-gradient(145deg, #FFFFFF 0%, #FCF9FF 100%)",
                      boxShadow: "0 8px 24px rgba(88, 28, 135, 0.07)",
                      overflow: "hidden",
                      position: "relative",
                      px:1,
                      py:1,
                      transition: "all 0.35s ease",

                      "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "4px",
                        opacity: 0,
                        transition: "opacity 0.3s ease",
                      },

                      "&:hover": {
                        borderColor: "#C084FC",
                        boxShadow: "0 18px 40px rgba(88, 28, 135, 0.14)",
                        transform: "translateY(-6px)",

                        "&::before": {
                          opacity: 1,
                        },
                      },
                    }}
                  >
                    {/* Service Image */}
                    {service.image && (
                      <CardMedia
                        component="img"
                        image={`http://localhost:5000/${service.image.replace(
                          /\\/g,
                          "/"
                        )}`}
                        alt={service.title}
                        sx={{
                                height: {
                                xs: 200,
                                sm: 220,
                                md: 200,
                                },
                                borderRadius:3,
                                 boxShadow: "0 18px 40px rgba(88, 28, 135, 0.14)",
                                width: "100%",
                                objectFit: "cover",
                              
                        }}       
                      />
                    )}

                    {/* Service Content */}
                    <CardContent
                      sx={{
                        p: {
                          xs: 2.5,
                          sm: 3,
                        },
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          color: "#581C87",
                          fontWeight: 700,
                          fontSize: {
                            xs: "1.2rem",
                            sm: "1.35rem",
                          },
                          mb: 1.5,
                          fontFamily: "var(--heading)",
                        }}
                      >
                        {service.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#6B21A8",
                          lineHeight: 1.7,
                          fontSize: {
                            xs: "0.9rem",
                            sm: "0.95rem",
                          },
                          fontFamily: "var(--sans)",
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

    </Box>
  );

};

export default ServicesSection;