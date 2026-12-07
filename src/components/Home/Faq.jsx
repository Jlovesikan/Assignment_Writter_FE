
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

import getFaqService, {
  getFaqSection,
} from "../../services/faqService";

const defaultSection = {
  sectionLabel: "NEED HELP?",
  sectionTitle: "Frequently Asked",
  sectionHighlight: "Questions",
  sectionDescription:
    "Have questions about our assignment writing services? Find helpful answers to the most common questions below.",

  backgroundGradientStart: "#FAF7FF",
  backgroundGradientMiddle: "#F3E8FF",
  backgroundGradientEnd: "#FAF7FF",

  decorationColor: "rgba(192, 132, 252, 0.12)",
  decorationSecondaryColor: "rgba(147, 51, 234, 0.08)",

  sectionLabelColor: "#7E22CE",
  sectionLabelBackgroundColor: "#F3E8FF",
  sectionLabelBorderColor: "#E9D5FF",

  sectionTitleColor: "#3B0764",
  sectionHighlightColor: "#9333EA",
  sectionDescriptionColor: "#806B91",

  dividerStartColor: "#9333EA",
  dividerEndColor: "#C084FC",

  accordionBackgroundColor: "#FFFFFF",
  accordionBorderColor: "#E9D5FF",
  accordionActiveBorderColor: "#C084FC",
  accordionHoverBorderColor: "#C084FC",

  accordionActiveQuestionColor: "#7E22CE",
  accordionQuestionColor: "#581C87",
  accordionAnswerColor: "#806B91",
  accordionDividerColor: "#F0E4FA",

  questionNumberColor: "#9333EA",
  questionNumberBackgroundColor: "#FAF7FF",
  questionNumberActiveBackgroundColor: "#F3E8FF",

  expandIconColor: "#9333EA",
  expandIconBackgroundColor: "#F3E8FF",
  expandIconActiveColor: "#FFFFFF",
  expandIconActiveBackgroundColor: "#9333EA",

  emptyIconColor: "#A855F7",
  emptyTitleColor: "#581C87",
  emptyDescriptionColor: "#806B91",
  emptyBackgroundColor: "rgba(255,255,255,0.75)",
  emptyBorderColor: "#E9D5FF",

  loadingColor: "#9333EA",
  loadingTextColor: "#806B91",
};

const FAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [section, setSection] = useState({});
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const [faqResult, sectionResult] =
          await Promise.allSettled([
            getFaqService(),
            getFaqSection(),
          ]);

        // Fetch FAQ cards
        if (faqResult.status === "fulfilled") {
          const data = faqResult.value;

          const faqData = data.getfaq || data.data || [];

          setFaqs(Array.isArray(faqData) ? faqData : []);
        } else {
          console.error(
            "Error fetching FAQs:",
            faqResult.reason
          );
        }

        // Fetch FAQ section settings
        if (sectionResult.status === "fulfilled") {
          const data = sectionResult.value;

          setSection(data.faqSection || {});
        } else {
          console.error(
            "Error fetching FAQ section:",
            sectionResult.reason
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  // Merge API settings with default settings
  const s = {
    ...defaultSection,
    ...section,
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, sm: 10, md: 12 },
        background: `linear-gradient(145deg, ${s.backgroundGradientStart} 0%, ${s.backgroundGradientMiddle} 50%, ${s.backgroundGradientEnd} 100%)`,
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
          background: s.decorationColor,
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
          background: s.decorationSecondaryColor,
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
              backgroundColor: s.sectionLabelBackgroundColor,
              border: `1px solid ${s.sectionLabelBorderColor}`,
              mb: 2.5,
            }}
          >
            <AutoAwesome
              sx={{
                fontSize: 17,
                color: s.sectionHighlightColor,
              }}
            />

            <Typography
              sx={{
                color: s.sectionLabelColor,
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: 1.3,
              }}
            >
              {s.sectionLabel}
            </Typography>
          </Box>

          <Typography
            component="h2"
            sx={{
              color: s.sectionTitleColor,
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
            {s.sectionTitle}{" "}
            <Box
              component="span"
              sx={{
                color: s.sectionHighlightColor,
              }}
            >
              {s.sectionHighlight}
            </Box>
          </Typography>

          <Typography
            sx={{
              color: s.sectionDescriptionColor,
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
            {s.sectionDescription}
          </Typography>

          {/* Heading Underline */}
          <Box
            sx={{
              width: 65,
              height: 4,
              borderRadius: 5,
              background: `linear-gradient(90deg, ${s.dividerStartColor}, ${s.dividerEndColor})`,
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
              sx={{
                color: s.loadingColor,
              }}
            />

            <Typography
              sx={{
                color: s.loadingTextColor,
              }}
            >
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
              backgroundColor: s.emptyBackgroundColor,
              border: `1px solid ${s.emptyBorderColor}`,
            }}
          >
            <AutoAwesome
              sx={{
                color: s.emptyIconColor,
                fontSize: 42,
                mb: 1,
              }}
            />

            <Typography
              sx={{
                color: s.emptyTitleColor,
                fontWeight: 700,
                fontSize: "1.1rem",
              }}
            >
              No FAQs Available
            </Typography>

            <Typography
              sx={{
                color: s.emptyDescriptionColor,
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
                      ? s.accordionActiveBorderColor
                      : s.accordionBorderColor,
                    borderRadius: "16px !important",
                    overflow: "hidden",
                    backgroundColor: s.accordionBackgroundColor,
                    boxShadow: isExpanded
                      ? "0 12px 30px rgba(88,28,135,0.09)"
                      : "0 5px 18px rgba(88,28,135,0.035)",
                    transition: "all 0.3s ease",

                    "&:before": {
                      display: "none",
                    },

                    "&:hover": {
                      borderColor: s.accordionHoverBorderColor,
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
                            ? s.expandIconActiveBackgroundColor
                            : s.expandIconBackgroundColor,
                          color: isExpanded
                            ? s.expandIconActiveColor
                            : s.expandIconColor,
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
                          ? s.questionNumberActiveBackgroundColor
                          : s.questionNumberBackgroundColor,
                        color: s.questionNumberColor,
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
                          ? s.accordionActiveQuestionColor
                          : s.accordionQuestionColor,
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
                        borderTop: `1px solid ${s.accordionDividerColor}`,
                      }}
                    >
                      <Typography
                        sx={{
                          color: s.accordionAnswerColor,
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
