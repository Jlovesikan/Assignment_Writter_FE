import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import getFaqService from "../../services/faqService";

const FAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFAQs = async () => {
        try {
               const data = await getFaqService();
       
               setFaqs(data.getfaq || data.data || []);
             } catch (error) {
               console.error("Error fetching FaqSection:", error);
             } finally {
               setLoading(false);
             }
    };

    fetchFAQs();
  }, []);

  return (
    <Box
      component="section"
      sx={{
        py: {
          xs: 7,
          sm: 8,
          md: 10,
        },
        bgcolor: "#FAF7FF",
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          px: {
            xs: 2,
            sm: 3,
          },
        }}
      >
        {/* Section Heading */}
        <Box
          sx={{
            textAlign: "center",
            mb: {
              xs: 4,
              md: 5,
            },
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#3B0764",
              fontWeight: 700,
              fontSize: {
                xs: "1.8rem",
                sm: "2.1rem",
                md: "2.5rem",
              },
              lineHeight: 1.2,
              mb: 1.5,
            }}
          >
            Frequently Asked Questions
          </Typography>

          <Typography
            sx={{
              color: "#9333EA",
              fontSize: {
                xs: "0.9rem",
                sm: "1rem",
              },
              lineHeight: 1.7,
              maxWidth: 650,
              mx: "auto",
            }}
          >
            Find answers to some of the most common questions about our
            assignment writing service.
          </Typography>
        </Box>

        {/* Loading */}
        {loading && (
          <Typography
            sx={{
              textAlign: "center",
              color: "#6B7280",
            }}
          >
            Loading FAQs...
          </Typography>
        )}

        {/* No FAQs */}
        {!loading && faqs.length === 0 && (
          <Typography
            sx={{
              textAlign: "center",
              color: "#6B7280",
            }}
          >
            No FAQs available at the moment.
          </Typography>
        )}

        {/* FAQ List */}
        {!loading &&
          faqs.map((faq) => (
            <Accordion
              key={faq._id}
              disableGutters
              elevation={0}
              sx={{
                mb: 1.5,
                border: "1px solid #E9D5FF",
                borderRadius: "10px !important",
                overflow: "hidden",
                bgcolor: "#FFFFFF",

                "&:before": {
                  display: "none",
                },

                "&:hover": {
                  borderColor: "#D8B4FE",
                },
              }}
            >
              <AccordionSummary
                expandIcon={
                  <ExpandMoreIcon
                    sx={{
                      color: "#A855F7",
                    }}
                  />
                }
                sx={{
                  px: {
                    xs: 2,
                    sm: 3,
                  },
                  py: {
                    xs: 0.5,
                    sm: 0.8,
                  },

                  "& .MuiAccordionSummary-content": {
                    my: 1.5,
                  },
                }}
              >
                <Typography
                  sx={{
                    color: "#581C87",
                    fontWeight: 600,
                    fontSize: {
                      xs: "0.9rem",
                      sm: "1rem",
                    },
                    lineHeight: 1.5,
                  }}
                >
                  {faq.question}
                </Typography>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  px: {
                    xs: 2,
                    sm: 3,
                  },
                  pt: 0,
                  pb: 2.5,
                }}
              >
                <Typography
                  sx={{
                    color: "#6B7280",
                    fontSize: {
                      xs: "0.85rem",
                      sm: "0.95rem",
                    },
                    lineHeight: 1.7,
                  }}
                >
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
      </Container>
    </Box>
  );
};

export default FAQ;
