
import { useEffect, useState } from "react";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Typography,
  CircularProgress,
} from "@mui/material";

import {
  ExpandMore,
  AutoAwesome,
} from "@mui/icons-material";

import getFaqService from "../../services/faqService";

const FAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const data = await getFaqService();
        setFaqs(data.getfaq || data.data || []);
      } catch (error) {
        console.error("Error fetching FAQs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, sm: 10, md: 12 },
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
          left: -100,
          width: 280,
          height: 280,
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
          right: -100,
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "rgba(147, 51, 234, 0.08)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="md"
        sx={{
          px: { xs: 2, sm: 3 },
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Section Heading */}
        <Box
          sx={{
            textAlign: "center",
            mb: { xs: 5, md: 7 },
          }}
        >
          {/* Badge */}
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
            <AutoAwesome
              sx={{
                fontSize: 17,
                color: "#9333EA",
              }}
            />

            <Typography
              sx={{
                color: "#7E22CE",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: 1.3,
              }}
            >
              NEED HELP?
            </Typography>
          </Box>

          <Typography
            component="h2"
            sx={{
              color: "#3B0764",
              fontWeight: 800,
              fontSize: {
                xs: "2rem",
                sm: "2.5rem",
                md: "3rem",
              },
              lineHeight: 1.2,
              mb: 2,
              fontFamily: "var(--heading)",
            }}
          >
            Frequently Asked{" "}
            <Box
              component="span"
              sx={{ color: "#9333EA" }}
            >
              Questions
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "#806B91",
              fontSize: {
                xs: "0.93rem",
                sm: "1.05rem",
              },
              lineHeight: 1.8,
              maxWidth: 650,
              mx: "auto",
              fontFamily: "var(--sans)",
            }}
          >
            Have questions about our assignment writing services?
            Find helpful answers to the most common questions below.
          </Typography>

          {/* Heading Underline */}
          <Box
            sx={{
              width: 65,
              height: 4,
              borderRadius: 5,
              background:
                "linear-gradient(90deg, #9333EA, #C084FC)",
              mx: "auto",
              mt: 3,
            }}
          />
        </Box>

        {/* Loading */}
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
              Loading FAQs...
            </Typography>
          </Box>
        )}

        {/* Empty State */}
        {!loading && faqs.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              py: 6,
              px: 2,
              borderRadius: 4,
              backgroundColor: "rgba(255,255,255,0.75)",
              border: "1px solid #E9D5FF",
            }}
          >
            <AutoAwesome
              sx={{
                color: "#A855F7",
                fontSize: 42,
                mb: 1,
              }}
            />

            <Typography
              sx={{
                color: "#581C87",
                fontWeight: 700,
                fontSize: "1.1rem",
              }}
            >
              No FAQs Available
            </Typography>

            <Typography
              sx={{
                color: "#806B91",
                mt: 1,
                fontSize: "0.9rem",
              }}
            >
              Frequently asked questions will be available soon.
            </Typography>
          </Box>
        )}

        {/* FAQ Accordion List */}
        {!loading && faqs.length > 0 && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {faqs.map((faq, index) => {
              const panel = `faq-${faq._id || index}`;
              const isExpanded = expanded === panel;

              return (
                <Accordion
                  key={faq._id || index}
                  expanded={isExpanded}
                  onChange={handleChange(panel)}
                  disableGutters
                  elevation={0}
                  sx={{
                    border: "1px solid",
                    borderColor: isExpanded
                      ? "#C084FC"
                      : "#E9D5FF",
                    borderRadius: "16px !important",
                    overflow: "hidden",
                    backgroundColor: "#FFFFFF",
                    boxShadow: isExpanded
                      ? "0 12px 30px rgba(88,28,135,0.09)"
                      : "0 5px 18px rgba(88,28,135,0.035)",
                    transition: "all 0.3s ease",

                    "&:before": {
                      display: "none",
                    },

                    "&:hover": {
                      borderColor: "#C084FC",
                      boxShadow:
                        "0 10px 25px rgba(88,28,135,0.08)",
                    },

                    "&.Mui-expanded": {
                      margin: 0,
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: isExpanded
                            ? "#9333EA"
                            : "#F3E8FF",
                          color: isExpanded
                            ? "#FFFFFF"
                            : "#9333EA",
                          transition: "all 0.3s ease",
                        }}
                      >
                        <ExpandMore
                          sx={{
                            fontSize: 23,
                            transform: isExpanded
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition: "transform 0.3s ease",
                          }}
                        />
                      </Box>
                    }
                    sx={{
                      px: { xs: 2, sm: 3 },
                      py: { xs: 1, sm: 1.2 },
                      minHeight: 72,

                      "&.Mui-expanded": {
                        minHeight: 72,
                      },

                      "& .MuiAccordionSummary-content": {
                        my: 1.5,
                        alignItems: "center",
                        gap: 2,
                      },

                      "& .MuiAccordionSummary-content.Mui-expanded": {
                        my: 1.5,
                      },
                    }}
                  >
                    {/* Question Number */}
                    <Box
                      sx={{
                        minWidth: 34,
                        width: 34,
                        height: 34,
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: isExpanded
                          ? "#F3E8FF"
                          : "#FAF7FF",
                        color: "#9333EA",
                        fontSize: "0.8rem",
                        fontWeight: 800,
                        transition: "all 0.3s ease",
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Box>

                    {/* Question */}
                    <Typography
                      sx={{
                        color: isExpanded
                          ? "#7E22CE"
                          : "#581C87",
                        fontWeight: 700,
                        fontSize: {
                          xs: "0.9rem",
                          sm: "1rem",
                        },
                        lineHeight: 1.6,
                        fontFamily: "var(--heading)",
                        transition: "color 0.3s ease",
                      }}
                    >
                      {faq.question}
                    </Typography>
                  </AccordionSummary>

                  <AccordionDetails
                    sx={{
                      px: { xs: 2, sm: 3 },
                      pt: 0,
                      pb: 3,
                    }}
                  >
                    <Box
                      sx={{
                        ml: { xs: 0, sm: 6 },
                        pt: 2,
                        borderTop: "1px solid #F0E4FA",
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#806B91",
                          fontSize: {
                            xs: "0.88rem",
                            sm: "0.95rem",
                          },
                          lineHeight: 1.9,
                          fontFamily: "var(--sans)",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {faq.answer}
                      </Typography>
                    </Box>
                  </AccordionDetails>
                </Accordion>
              );
            })}
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default FAQ;
