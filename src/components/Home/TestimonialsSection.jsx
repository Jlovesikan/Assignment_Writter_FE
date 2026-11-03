import { useEffect, useRef, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  IconButton,
  Rating,
  Typography,
} from "@mui/material";

import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import getTestimonials from "../../services/testimonialService";

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const swiperRef = useRef(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await getTestimonials();

        setTestimonials(data.testimonials || []);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoadingTestimonials(false);
      }
    };

    fetchTestimonials();
  }, []);

  const handlePrevious = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const handleDotClick = (index) => {
    if (!swiperRef.current) return;

    if (testimonials.length >= 3) {
      swiperRef.current.slideToLoop(index);
    } else {
      swiperRef.current.slideTo(index);
    }
  };

  if (loadingTestimonials) {
    return (
      <Box
        sx={{
          py: { xs: 8, md: 10 },
          backgroundColor: "#F5F3FF",
        }}
      >
        <Container maxWidth="lg">
          <Typography
            sx={{
            textAlign:"center",
            color:"#6B21A8",
            fontWeight:600,
            }}
          >
            Loading testimonials...
          </Typography>
        </Container>
      </Box>
    );
  }

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <Box
      sx={{
        py: { xs: 8, md: 10 },
        backgroundColor: "#F5F3FF",
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 5, md: 7 }}
          sx={{
            display:"flex",
            alignItems:"center"
          }}
        >
          {/* LEFT CONTENT */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#A855F7",
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              TESTIMONIALS
            </Typography>

            <Typography
              variant="h3"
              sx={{
                mt: 1,
                mb: 2,
                fontWeight: 700,
                color: "#581C87",
                fontSize: {
                  xs: "2rem",
                  sm: "2.4rem",
                  md: "2.8rem",
                },
              }}
            >
              What Our Clients Say
            </Typography>

            <Typography
              sx={{
                color: "#6B21A8",
                lineHeight: 1.8,
                maxWidth: 500,
              }}
            >
              We are proud to provide high-quality assignment
              writing services that help students achieve their
              academic goals.
            </Typography>

            {/* ARROWS */}
            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                mt: 4,
              }}
            >
              <IconButton
                onClick={handlePrevious}
                sx={{
                  width: 44,
                  height: 44,
                  border: "1px solid #E9D5FF",
                  backgroundColor: "#fff",
                  color: "#6B21A8",
                  "&:hover": {
                    backgroundColor: "#E9D5FF",
                  },
                }}
              >
                <ArrowBackIosNewIcon fontSize="small" />
              </IconButton>

              <IconButton
                onClick={handleNext}
                sx={{
                  width: 44,
                  height: 44,
                  border: "1px solid #E9D5FF",
                  backgroundColor: "#fff",
                  color: "#6B21A8",
                  "&:hover": {
                    backgroundColor: "#E9D5FF",
                  },
                }}
              >
                <ArrowForwardIosIcon fontSize="small" />
              </IconButton>
            </Box>
          </Grid>

          {/* RIGHT TESTIMONIAL SLIDER */}
          <Grid 
          size={{ 
            xs: 12, 
            md: 7 
          }}
          >
            <Box
              sx={{
                width: "100%",
                overflow: "hidden",

                "& .swiper": {
                  width: "100%",
                  padding: {xs:"25px 0px 35px",md:"25px 0px 35px"},
                },

                /* Normal cards */
                "& .swiper-slide": {
                  transition:
                    "transform 0.45s ease, filter 0.45s ease, opacity 0.45s ease",
                  transform: "scale(0.88)",
                  opacity: 1,
                  filter: "blur(0.8px)",
                },

                /* Center card */
                "& .swiper-slide-active": {
                  transform: "scale(1.05)",
                  opacity: 1,
                  filter: "blur(0)",
                  zIndex: 2,
                },

                /* Left and right cards */
                "& .swiper-slide-prev, & .swiper-slide-next": {
                  transform: "scale(0.88)",
                  opacity: 1,
                  filter: "blur(0.8px)",
                },
              }}
            >
              <Swiper
                modules={[Autoplay]}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setActiveTestimonial(swiper.realIndex);
                }}
                centeredSlides
                spaceBetween={18}
                slidesPerView={1.05}
                loop={testimonials.length >= 3}
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  600: {
                    slidesPerView: 1.25,
                  },
                  900: {
                    slidesPerView: 1.6,
                  },
                }}
              >
                {testimonials.map((testimonial) => (
                  <SwiperSlide key={testimonial._id}>
                    <Card
                      sx={{
                        minHeight: {
                          xs: 180,
                          sm: 250,
                          md: 260,
                        },
                        border: "1px solid #E9D5FF",
                        boxShadow: "0.1px",
                        borderRadius: 3,
                        backgroundColor: "#E9D5FF ",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                      }}
                    >
                      <CardContent
                        sx={{
                          p: { xs: 2.5, sm: 3 },
                          "&:last-child": {
                            pb: { xs: 2.5, sm: 3 },
                          },
                        }}
                      >
                        {/* Rating */}
                        <Rating
                          value={testimonial.rating}
                          readOnly
                          size="small"
                          sx={{
                            mb: 2,
                          }}
                        />

                        {/* Message */}
                        <Typography
                          sx={{
                            color: "#374151",
                            lineHeight: 1.8,
                            fontSize: {
                              xs: "0.9rem",
                              sm: "0.95rem",
                            },
                            mb: 3,
                          }}
                        >
                          "{testimonial.message}"
                        </Typography>

                        {/* Name */}
                        <Typography
                          sx={{
                            color: "#581C87",
                            fontWeight: 700,
                          }}
                        >
                          {testimonial.name}
                        </Typography>

                        {/* Role */}
                        <Typography
                          variant="body2"
                          sx={{
                            color: "#9333EA",
                            mt: 0.5,
                          }}
                        >
                          {testimonial.role}
                        </Typography>
                      </CardContent>
                    </Card>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* DOTS */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 1,
                  mt: 1,
                }}
              >
                {testimonials.map((_, index) => (
                  <Box
                    key={index}
                    onClick={() => handleDotClick(index)}
                    sx={{
                      width:
                        activeTestimonial === index ? 24 : 8,
                      height: 8,
                      borderRadius: 10,
                      backgroundColor:
                        activeTestimonial === index
                          ? "#A855F7"
                          : "#D8B4FE",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default TestimonialsSection;