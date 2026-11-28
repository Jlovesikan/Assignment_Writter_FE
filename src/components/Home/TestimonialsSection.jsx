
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
  CircularProgress,
} from "@mui/material";

import {
  ArrowBackIosNew,
  ArrowForwardIos,
  FormatQuote,
  AutoAwesome,
  Star,
} from "@mui/icons-material";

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

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, sm: 10, md: 13 },
        background:
          "linear-gradient(145deg, #FAF7FF 0%, #F3E8FF 50%, #FAF7FF 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Decorations */}
      <Box
        sx={{
          position: "absolute",
          top: -100,
          right: -80,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(192, 132, 252, 0.12)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          bottom: -100,
          left: -100,
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "rgba(147, 51, 234, 0.08)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Section Header */}
        <Box
          sx={{
            textAlign: "center",
            mb: { xs: 6, md: 8 },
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
              backgroundColor: "#F3E8FF",
              border: "1px solid #E9D5FF",
              mb: 2.5,
            }}
          >
            <AutoAwesome sx={{ fontSize: 17, color: "#9333EA" }} />

            <Typography
              sx={{
                color: "#7E22CE",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: 1.3,
              }}
            >
              CLIENT EXPERIENCES
            </Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              color: "#3B0764",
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
            Words From Our{" "}
            <Box component="span" sx={{ color: "#9333EA" }}>
              Clients
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "#806B91",
              maxWidth: 650,
              mx: "auto",
              lineHeight: 1.8,
              fontSize: { xs: "0.95rem", sm: "1.05rem" },
              fontFamily: "var(--sans)",
            }}
          >
            Discover what students say about their experience with our
            assignment writing services. Your satisfaction and success
            inspire everything we do.
          </Typography>

          <Box
            sx={{
              width: 65,
              height: 4,
              borderRadius: 5,
              background: "linear-gradient(90deg, #9333EA, #C084FC)",
              mx: "auto",
              mt: 3,
            }}
          />
        </Box>

        {/* Loading */}
        {loadingTestimonials && (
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
              Loading testimonials...
            </Typography>
          </Box>
        )}

        {/* Empty State */}
        {!loadingTestimonials && testimonials.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              py: 6,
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
              No Testimonials Available
            </Typography>

            <Typography sx={{ color: "#806B91", mt: 1 }}>
              Customer feedback will be displayed here.
            </Typography>
          </Box>
        )}

        {/* Testimonials Content */}
        {!loadingTestimonials && testimonials.length > 0 && (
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
              <Box
                sx={{
                  maxWidth: 480,
                  mx: { xs: "auto", md: 0 },
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                {/* Small Label */}
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 28,
                      height: 2,
                      borderRadius: 5,
                      backgroundColor: "#A855F7",
                    }}
                  />

                  <Typography
                    sx={{
                      color: "#9333EA",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      letterSpacing: 1.2,
                    }}
                  >
                    REAL FEEDBACK
                  </Typography>
                </Box>

                <Typography
                  variant="h3"
                  sx={{
                    color: "#3B0764",
                    fontWeight: 800,
                    fontSize: {
                      xs: "1.9rem",
                      sm: "2.3rem",
                      md: "2.7rem",
                    },
                    lineHeight: 1.25,
                    fontFamily: "var(--heading)",
                    mb: 2.5,
                  }}
                >
                  Building Trust Through{" "}
                  <Box component="span" sx={{ color: "#9333EA" }}>
                    Quality
                  </Box>
                  .
                </Typography>

                <Typography
                  sx={{
                    color: "#806B91",
                    fontSize: { xs: "0.95rem", sm: "1rem" },
                    lineHeight: 1.9,
                    fontFamily: "var(--sans)",
                  }}
                >
                  Every review represents a student's experience and
                  confidence in our work. We focus on quality,
                  reliability, and timely delivery to make every
                  assignment experience better.
                </Typography>

                {/* Rating Highlight */}
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1.5,
                    mt: 3.5,
                    px: 2.5,
                    py: 1.7,
                    borderRadius: 3,
                    backgroundColor: "rgba(255,255,255,0.75)",
                    border: "1px solid #E9D5FF",
                    boxShadow:
                      "0 8px 25px rgba(88,28,135,0.05)",
                  }}
                >
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 2.5,
                      backgroundColor: "#F3E8FF",
                    }}
                  >
                    <Star sx={{ color: "#9333EA", fontSize: 25 }} />
                  </Box>

                  <Box sx={{ textAlign: "left" }}>
                    <Typography
                      sx={{
                        color: "#581C87",
                        fontWeight: 800,
                        fontSize: "1rem",
                      }}
                    >
                      Student Feedback
                    </Typography>

                    <Typography
                      sx={{
                        color: "#806B91",
                        fontSize: "0.8rem",
                      }}
                    >
                      Your opinion matters to us
                    </Typography>
                  </Box>
                </Box>

                {/* Navigation Arrows */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: {
                      xs: "center",
                      md: "flex-start",
                    },
                    gap: 1.5,
                    mt: 4,
                  }}
                >
                  <IconButton
                    onClick={handlePrevious}
                    aria-label="Previous testimonial"
                    sx={{
                      width: 46,
                      height: 46,
                      color: "#7E22CE",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E9D5FF",
                      boxShadow:
                        "0 5px 15px rgba(88,28,135,0.06)",
                      transition: "all 0.3s ease",

                      "&:hover": {
                        color: "#FFFFFF",
                        backgroundColor: "#9333EA",
                        borderColor: "#9333EA",
                        transform: "translateX(-3px)",
                      },
                    }}
                  >
                    <ArrowBackIosNew fontSize="small" />
                  </IconButton>

                  <IconButton
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    sx={{
                      width: 46,
                      height: 46,
                      color: "#7E22CE",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E9D5FF",
                      boxShadow:
                        "0 5px 15px rgba(88,28,135,0.06)",
                      transition: "all 0.3s ease",

                      "&:hover": {
                        color: "#FFFFFF",
                        backgroundColor: "#9333EA",
                        borderColor: "#9333EA",
                        transform: "translateX(3px)",
                      },
                    }}
                  >
                    <ArrowForwardIos fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            </Grid>

            {/* RIGHT TESTIMONIAL SLIDER */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Box
                sx={{
                  width: "100%",
                  overflow: "hidden",

                  "& .swiper": {
                    width: "100%",
                    padding: {
                      xs: "25px 0px 35px",
                      md: "30px 0px 40px",
                    },
                  },

                  "& .swiper-slide": {
                    height: "auto",
                    transition:
                      "transform 0.4s ease, opacity 0.4s ease, filter 0.4s ease",
                    transform: "scale(0.92)",
                    opacity: 0.65,
                    filter: "blur(0.5px)",
                  },

                  "& .swiper-slide-active": {
                    transform: "scale(1)",
                    opacity: 1,
                    filter: "blur(0)",
                    zIndex: 2,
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
                  slidesPerView={1}
                  loop={testimonials.length >= 3}
                  autoplay={{
                    delay: 4500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  breakpoints={{
                    600: {
                      slidesPerView: 1.15,
                    },
                    900: {
                      slidesPerView: 1.25,
                    },
                  }}
                >
                  {testimonials.map((testimonial) => (
                    <SwiperSlide key={testimonial._id}>
                      <Card
                        sx={{
                          minHeight: {
                            xs: 250,
                            sm: 270,
                            md: 285,
                          },
                          height: "100%",
                          borderRadius: 4,
                          border: "1px solid #E9D5FF",
                          background:
                            "linear-gradient(145deg, #FFFFFF 0%, #F9F3FF 100%)",
                          boxShadow:
                            "0 12px 35px rgba(88,28,135,0.09)",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        {/* Decorative Quote Icon */}
                        <Box
                          sx={{
                            position: "absolute",
                            top: 15,
                            right: 20,
                            width: 58,
                            height: 58,
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "#F3E8FF",
                          }}
                        >
                          <FormatQuote
                            sx={{
                              fontSize: 38,
                              color: "#C084FC",
                            }}
                          />
                        </Box>

                        <CardContent
                          sx={{
                            p: { xs: 3, sm: 3.5, md: 4 },
                            "&:last-child": {
                              pb: { xs: 3, sm: 3.5, md: 4 },
                            },
                          }}
                        >
                          {/* Rating */}
                          <Rating
                            value={Number(testimonial.rating) || 0}
                            readOnly
                            size="small"
                            sx={{
                              mb: 2.5,
                              "& .MuiRating-iconFilled": {
                                color: "#F59E0B",
                              },
                            }}
                          />

                          {/* Message */}
                          <Typography
                            sx={{
                              color: "#51415F",
                              fontSize: {
                                xs: "0.93rem",
                                sm: "1rem",
                              },
                              lineHeight: 1.9,
                              fontFamily: "var(--sans)",
                              mb: 3.5,
                              overflowWrap: "anywhere",
                            }}
                          >
                            "{testimonial.message}"
                          </Typography>

                          {/* Divider */}
                          <Box
                            sx={{
                              height: "1px",
                              width: "100%",
                              backgroundColor: "#E9D5FF",
                              mb: 2.5,
                            }}
                          />

                          {/* Customer Details */}
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: 2,
                            }}
                          >
                            <Box>
                              <Typography
                                sx={{
                                  color: "#581C87",
                                  fontWeight: 800,
                                  fontSize: "1rem",
                                  fontFamily: "var(--heading)",
                                }}
                              >
                                {testimonial.name}
                              </Typography>

                              <Typography
                                sx={{
                                  color: "#9333EA",
                                  fontSize: "0.85rem",
                                  mt: 0.5,
                                }}
                              >
                                {testimonial.role}
                              </Typography>
                            </Box>

                            <Box
                              sx={{
                                width: 42,
                                height: 42,
                                minWidth: 42,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background:
                                  "linear-gradient(135deg, #9333EA, #C084FC)",
                                color: "#FFFFFF",
                                fontWeight: 800,
                                fontSize: "1.1rem",
                              }}
                            >
                              {testimonial.name?.charAt(0)?.toUpperCase() || "S"}
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Pagination Dots */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 1,
                    mt: 0.5,
                  }}
                >
                  {testimonials.map((testimonial, index) => (
                    <Box
                      key={testimonial._id || index}
                      onClick={() => handleDotClick(index)}
                      sx={{
                        width: activeTestimonial === index ? 26 : 8,
                        height: 8,
                        borderRadius: 10,
                        backgroundColor:
                          activeTestimonial === index
                            ? "#9333EA"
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
        )}
      </Container>
    </Box>
  );
};

export default TestimonialsSection;
