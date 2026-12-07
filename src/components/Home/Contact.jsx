
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Rating,
  Divider,
} from "@mui/material";

import {
  AutoAwesome,
  Email,
  Phone,
  LocationOn,
  AccessTime,
  Send,
  ContactSupport,
  RateReview,
  Star,
  Chat,
  Favorite,
} from "@mui/icons-material";

import { useEffect, useState } from "react";

import {
  getContactSection,
  createContact,
} from "../../services/contactService";

import { createTestimonial } from "../../services/testimonialService";

// DEFAULT CONTACT SECTION VALUES
const defaultSection = {
  // Main Section
  sectionLabel: "LET'S CONNECT",
  sectionTitle: "Get In Touch With Us",
  sectionDescription:
    "Have a question or need assistance? Our team is always ready to help you. Send us a message and we will get back to you soon.",

  // Contact Information
  contactHeading: "Contact Information",
  contactDescription:
    "We are here to help you with your questions and assignment needs.",

  supportEmail: "support@example.com",
  phoneNumber: "+94 00 000 0000",
  location: "Sri Lanka",
  workingHours: "Monday - Friday, 9 AM - 5 PM",

  // Contact Form
  formLabel: "SEND US A MESSAGE",
  formHeading: "Get In Touch",
  formDescription:
    "Fill out the form below and our team will get back to you as soon as possible.",
  nameLabel: "Your Name",
  emailLabel: "Email Address",
  messageLabel: "Your Message",
  submitButtonText: "Send Message",

  // Feedback Section
  feedbackLabel: "YOUR FEEDBACK MATTERS",
  feedbackHeading: "Share Your Experience",
  feedbackDescription:
    "Your opinion helps us improve our assignment writing service and helps other students make better decisions.",
  feedbackNameLabel: "Your Name",
  feedbackRoleLabel: "Your Role",
  ratingLabel: "Rate Your Experience",
  feedbackMessageLabel: "Share Your Feedback",
  feedbackPlaceholder: "Tell us about your experience...",
  feedbackButtonText: "Submit Feedback",
  feedbackNote:
    "Your feedback will be reviewed by our team before appearing on our website.",
  bottomMessage:
    "Thank you for choosing our Assignment Writing Service.",

  // Backgrounds
  sectionBackground:
    "linear-gradient(145deg, #F5EDFF 0%, #E9D5FF 50%, #F8F3FF 100%)",
  leftPanelBackground:
    "linear-gradient(145deg, #581C87, #7E22CE, #9333EA)",
  rightPanelBackground: "#FFFFFF",
  feedbackBackground: "#FFFFFF",
  feedbackRatingBackground: "#FAF5FF",

  // Section Typography Colors
  sectionLabelColor: "#7E22CE",
  sectionTitleColor: "#3B0764",
  sectionHighlightColor: "#9333EA",
  sectionDescriptionColor: "#806B91",

  // Contact Panel Colors
  contactPanelTextColor: "#FFFFFF",
  contactPanelDescriptionColor: "#E9D5FF",

  // Form Colors
  formBackgroundColor: "#FFFFFF",
  inputBackgroundColor: "#F3E8FF",
  inputTextColor: "#3B0764",
  inputLabelColor: "#806B91",

  // Button Colors
  buttonBackground: "linear-gradient(135deg, #9333EA, #7E22CE)",
  buttonHoverBackground:
    "linear-gradient(135deg, #7E22CE, #581C87)",
  buttonTextColor: "#FFFFFF",

  // Other Design Colors
  borderColor: "#E9D5FF",
  iconBackgroundColor: "#F3E8FF",
  iconColor: "#9333EA",
  ratingStarColor: "#F59E0B",
  ratingEmptyColor: "#D8C6E8",
  dividerColor: "#F0E2FF",
};

// CONTACT PAGE
const Contact = () => {
  // CONTACT SECTION STATE
  const [contactSection, setContactSection] = useState(null);
  const [sectionLoading, setSectionLoading] = useState(true);
  const [sectionError, setSectionError] = useState("");

  // CONTACT FORM STATE
  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // FEEDBACK FORM STATE
  const [testimonial, setTestimonial] = useState({
    name: "",
    role: "Student",
    rating: 5,
    message: "",
  });

  const [feedbackSuccess, setFeedbackSuccess] = useState("");
  const [feedbackError, setFeedbackError] = useState("");
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  // FETCH CONTACT SECTION
  useEffect(() => {
    const fetchContactSection = async () => {
      try {
        setSectionLoading(true);
        setSectionError("");

        const response = await getContactSection();

        if (response.success) {
          setContactSection(response.contactSection);
        }
      } catch (error) {
        console.error("Error fetching contact section:", error);

        setSectionError(
          error.response?.data?.message ||
            "Unable to load contact information."
        );
      } finally {
        setSectionLoading(false);
      }
    };

    fetchContactSection();
  }, []);

  // MERGE DEFAULT AND DATABASE VALUES
  const s = {
    ...defaultSection,
    ...(contactSection || {}),
  };

  // CONTACT INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setContact((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SUBMIT CONTACT FORM
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setSuccess("");
      setError("");

      const response = await createContact(contact);

      if (response.success) {
        setSuccess(
          response.message ||
            "Your message has been sent successfully."
        );

        setContact({
          name: "",
          email: "",
          message: "",
        });
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // FEEDBACK INPUT CHANGE
  const handleFeedbackChange = (e) => {
    const { name, value } = e.target;

    setTestimonial((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SUBMIT FEEDBACK
  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();

    try {
      setFeedbackLoading(true);
      setFeedbackSuccess("");
      setFeedbackError("");

      const response = await createTestimonial(testimonial);

      if (response.success) {
        setFeedbackSuccess(
          response.message ||
            "Thank you! Your feedback has been submitted successfully and is waiting for approval."
        );

        setTestimonial({
          name: "",
          role: "Student",
          rating: 5,
          message: "",
        });
      }
    } catch (error) {
      setFeedbackError(
        error.response?.data?.message ||
          "Failed to submit feedback. Please try again."
      );
    } finally {
      setFeedbackLoading(false);
    }
  };

  // CONTACT INFORMATION
  const contactItems = [
    {
      icon: <Email />,
      title: "Email Support",
      value: s.supportEmail,
      link: s.supportEmail
        ? `mailto:${s.supportEmail}`
        : null,
    },
    {
      icon: <Phone />,
      title: "Call Us",
      value: s.phoneNumber,
      link: s.phoneNumber
        ? `tel:${s.phoneNumber}`
        : null,
    },
    {
      icon: <LocationOn />,
      title: "Location",
      value: s.location,
      link: null,
    },
    {
      icon: <AccessTime />,
      title: "Working Hours",
      value: s.workingHours,
      link: null,
    },
  ];

  // DYNAMIC INPUT STYLE
  const lightFieldStyle = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: s.inputBackgroundColor,
      borderRadius: 2.5,
      color: s.inputTextColor,
      transition: "all 0.25s ease",

      "& fieldset": {
        borderColor: s.borderColor,
      },

      "&:hover fieldset": {
        borderColor: s.iconColor,
      },

      "&.Mui-focused fieldset": {
        borderColor: s.iconColor,
        borderWidth: 2,
      },
    },

    "& .MuiInputLabel-root": {
      color: s.inputLabelColor,
      fontSize: "0.9rem",
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: s.iconColor,
    },

    "& .MuiInputBase-input": {
      color: s.inputTextColor,
      fontSize: "0.95rem",
    },

    "& .MuiInputBase-input::placeholder": {
      color: s.inputLabelColor,
      opacity: 1,
    },

    "& input:-webkit-autofill": {
      WebkitBoxShadow: `0 0 0 1000px ${s.inputBackgroundColor} inset`,
      WebkitTextFillColor: s.inputTextColor,
      caretColor: s.inputTextColor,
      borderRadius: "inherit",
    },

    "& input:-webkit-autofill:hover": {
      WebkitBoxShadow: `0 0 0 1000px ${s.inputBackgroundColor} inset`,
      WebkitTextFillColor: s.inputTextColor,
    },

    "& input:-webkit-autofill:focus": {
      WebkitBoxShadow: `0 0 0 1000px ${s.inputBackgroundColor} inset`,
      WebkitTextFillColor: s.inputTextColor,
    },

    "& textarea": {
      scrollbarWidth: "none",

      "&::-webkit-scrollbar": {
        display: "none",
      },
    },

    "& .MuiInputLabel-asterisk": {
      display: "none",
    },
  };

  // DYNAMIC BUTTON STYLE
  const primaryButtonStyle = {
    background: s.buttonBackground,
    color: s.buttonTextColor,
    py: 1.7,
    fontWeight: 700,
    fontSize: "1rem",
    borderRadius: 2.5,
    textTransform: "none",
    boxShadow: "0 5px 15px rgba(147,51,234,0.2)",
    transition: "all 0.3s ease",

    "&:hover": {
      background: s.buttonHoverBackground,
      transform: "translateY(-2px)",
      boxShadow: "0 8px 20px rgba(88,28,135,0.25)",
    },

    "&:disabled": {
      background: "#C4A5DE",
      color: "#FFFFFF",
    },
  };

  return (
    <Box
      id="contact"
      sx={{
        background: s.sectionBackground,
        py: { xs: 7, md: 11 },
      }}
    >
      <Container maxWidth="lg">
        {/* CONTACT HEADING */}
        <Box
          sx={{
            textAlign: "center",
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
              backgroundColor: s.iconBackgroundColor,
              border: `1px solid ${s.borderColor}`,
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
              fontSize: { xs: "2rem", md: "3rem" },
              letterSpacing: "-1px",
              mb: 1.5,
            }}
          >
            {s.sectionTitle}
          </Typography>

          <Typography
            sx={{
              color: s.sectionDescriptionColor,
              maxWidth: 650,
              mx: "auto",
              lineHeight: 1.8,
              fontSize: { xs: "0.9rem", md: "1rem" },
            }}
          >
            {s.sectionDescription}
          </Typography>

          <Box
            sx={{
              width: 75,
              height: 4,
              borderRadius: 5,
              background: `linear-gradient(90deg, ${s.sectionHighlightColor}, #C084FC)`,
              mx: "auto",
              mt: 2.5,
            }}
          />
        </Box>

        {/* CONTACT MAIN LAYOUT */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "0.9fr 1.1fr",
            },
            borderRadius: 5,
            overflow: "hidden",
            backgroundColor: s.formBackgroundColor,
            boxShadow: "0 15px 55px rgba(88,28,135,0.12)",
            border: `1px solid ${s.borderColor}`,
          }}
        >
          {/* LEFT SIDE */}
          <Box
            sx={{
              background: s.leftPanelBackground,
              color: s.contactPanelTextColor,
              p: { xs: 3, sm: 4, md: 5 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: 58,
                height: 58,
                borderRadius: 3,
                backgroundColor: "rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 3,
              }}
            >
              <ContactSupport sx={{ fontSize: 32 }} />
            </Box>

            {sectionLoading ? (
              <Box sx={{ py: 5, textAlign: "center" }}>
                <CircularProgress sx={{ color: "#FFFFFF" }} />
              </Box>
            ) : sectionError ? (
              <Alert severity="error">{sectionError}</Alert>
            ) : (
              <>
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "1.8rem", md: "2.2rem" },
                    lineHeight: 1.3,
                    mb: 2,
                  }}
                >
                  {s.contactHeading}
                </Typography>

                <Typography
                  sx={{
                    color: s.contactPanelDescriptionColor,
                    lineHeight: 1.9,
                    mb: 4,
                  }}
                >
                  {s.contactDescription}
                </Typography>

                {/* CONTACT DETAILS */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                  }}
                >
                  {contactItems.map(
                    (item, index) =>
                      item.value && (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                          }}
                        >
                          <Box
                            sx={{
                              minWidth: 48,
                              height: 48,
                              borderRadius: 2.5,
                              backgroundColor:
                                "rgba(255,255,255,0.15)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              "& svg": {
                                fontSize: 23,
                              },
                            }}
                          >
                            {item.icon}
                          </Box>

                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              sx={{
                                fontWeight: 700,
                                fontSize: "0.9rem",
                                mb: 0.4,
                              }}
                            >
                              {item.title}
                            </Typography>

                            <Typography
                              component={item.link ? "a" : "p"}
                              href={item.link || undefined}
                              sx={{
                                color: s.contactPanelDescriptionColor,
                                fontSize: "0.9rem",
                                lineHeight: 1.7,
                                textDecoration: "none",
                                overflowWrap: "anywhere",

                                "&:hover": {
                                  color: s.contactPanelTextColor,
                                },
                              }}
                            >
                              {item.value}
                            </Typography>
                          </Box>
                        </Box>
                      )
                  )}
                </Box>
              </>
            )}
          </Box>

          {/* RIGHT SIDE - CONTACT FORM */}
          <Box
            sx={{
              backgroundColor: s.rightPanelBackground,
              p: { xs: 3, sm: 4, md: 5 },
            }}
          >
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: 2.5,
                backgroundColor: s.iconBackgroundColor,
                color: s.iconColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 2.5,
              }}
            >
              <Chat sx={{ fontSize: 26 }} />
            </Box>

            <Typography
              sx={{
                color: s.sectionLabelColor,
                fontWeight: 800,
                fontSize: "0.8rem",
                letterSpacing: 2,
                mb: 1,
              }}
            >
              {s.formLabel}
            </Typography>

            <Typography
              sx={{
                color: s.sectionTitleColor,
                fontWeight: 800,
                fontSize: { xs: "1.8rem", md: "2.3rem" },
                mb: 1.5,
              }}
            >
              {s.formHeading}
            </Typography>

            <Typography
              sx={{
                color: s.sectionDescriptionColor,
                lineHeight: 1.8,
                mb: 4,
                fontSize: "0.92rem",
              }}
            >
              {s.formDescription}
            </Typography>

            {/* CONTACT FORM */}
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2.5,
              }}
            >
              <TextField
                fullWidth
                label={s.nameLabel}
                name="name"
                autoComplete="name"
                value={contact.name}
                onChange={handleChange}
                required
                disabled={loading}
                variant="outlined"
                sx={lightFieldStyle}
              />

              <TextField
                fullWidth
                label={s.emailLabel}
                name="email"
                type="email"
                autoComplete="email"
                value={contact.email}
                onChange={handleChange}
                required
                disabled={loading}
                variant="outlined"
                sx={lightFieldStyle}
              />

              <TextField
                fullWidth
                label={s.messageLabel}
                name="message"
                multiline
                rows={5}
                value={contact.message}
                onChange={handleChange}
                required
                disabled={loading}
                variant="outlined"
                sx={lightFieldStyle}
              />

              {success && (
                <Alert severity="success">{success}</Alert>
              )}

              {error && (
                <Alert severity="error">{error}</Alert>
              )}

              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                endIcon={
                  loading ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <Send />
                  )
                }
                sx={primaryButtonStyle}
              >
                {loading ? "Sending..." : s.submitButtonText}
              </Button>
            </Box>
          </Box>
        </Box>

        {/* STUDENT FEEDBACK SECTION */}
        <Box
          sx={{
            mt: { xs: 7, md: 10 },
            p: { xs: 3, sm: 4, md: 6 },
            borderRadius: 5,
            backgroundColor: s.feedbackBackground,
            border: `1px solid ${s.borderColor}`,
            boxShadow: "0 15px 55px rgba(88,28,135,0.10)",
          }}
        >
          {/* FEEDBACK HEADER */}
          <Box
            sx={{
              textAlign: "center",
              mb: 4,
            }}
          >
            <Box
              sx={{
                width: 60,
                height: 60,
                mx: "auto",
                mb: 2,
                borderRadius: 3,
                backgroundColor: s.iconBackgroundColor,
                color: s.iconColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <RateReview sx={{ fontSize: 32 }} />
            </Box>

            <Typography
              sx={{
                color: s.sectionLabelColor,
                fontWeight: 800,
                fontSize: "0.8rem",
                letterSpacing: 2,
                mb: 1,
              }}
            >
              {s.feedbackLabel}
            </Typography>

            <Typography
              sx={{
                color: s.sectionTitleColor,
                fontWeight: 800,
                fontSize: { xs: "1.8rem", md: "2.5rem" },
                mb: 1.5,
              }}
            >
              {s.feedbackHeading}
            </Typography>

            <Typography
              sx={{
                color: s.sectionDescriptionColor,
                fontSize: "0.95rem",
                lineHeight: 1.8,
                maxWidth: 600,
                mx: "auto",
              }}
            >
              {s.feedbackDescription}
            </Typography>
          </Box>

          <Divider
            sx={{
              mb: 4,
              borderColor: s.dividerColor,
            }}
          />

          {/* FEEDBACK FORM */}
          <Box
            component="form"
            onSubmit={handleFeedbackSubmit}
            sx={{
              maxWidth: 650,
              mx: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            <TextField
              fullWidth
              label={s.feedbackNameLabel}
              name="name"
              autoComplete="name"
              value={testimonial.name}
              onChange={handleFeedbackChange}
              required
              disabled={feedbackLoading}
              variant="outlined"
              sx={lightFieldStyle}
            />

            <TextField
              fullWidth
              label={s.feedbackRoleLabel}
              name="role"
              value={testimonial.role}
              onChange={handleFeedbackChange}
              disabled={feedbackLoading}
              variant="outlined"
              sx={lightFieldStyle}
            />

            {/* STAR RATING */}
            <Box
              sx={{
                p: 3,
                borderRadius: 3,
                backgroundColor: s.feedbackRatingBackground,
                border: `1px solid ${s.borderColor}`,
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  color: s.sectionTitleColor,
                  fontWeight: 700,
                  mb: 1.5,
                }}
              >
                {s.ratingLabel}
              </Typography>

              <Rating
                name="rating"
                value={testimonial.rating}
                onChange={(event, newValue) => {
                  setTestimonial((prev) => ({
                    ...prev,
                    rating: newValue || 5,
                  }));
                }}
                disabled={feedbackLoading}
                size="large"
                icon={
                  <Star
                    sx={{
                      color: s.ratingStarColor,
                      fontSize: 38,
                    }}
                  />
                }
                emptyIcon={
                  <Star
                    sx={{
                      color: s.ratingEmptyColor,
                      fontSize: 38,
                    }}
                  />
                }
              />

              <Typography
                sx={{
                  color: s.sectionDescriptionColor,
                  fontSize: "0.85rem",
                  mt: 1,
                }}
              >
                {testimonial.rating} out of 5 stars
              </Typography>
            </Box>

            {/* FEEDBACK MESSAGE */}
            <TextField
              fullWidth
              label={s.feedbackMessageLabel}
              name="message"
              value={testimonial.message}
              onChange={handleFeedbackChange}
              required
              disabled={feedbackLoading}
              multiline
              rows={5}
              variant="outlined"
              placeholder={s.feedbackPlaceholder}
              slotProps={{
                htmlInput: {
                  maxLength: 500,
                  minLength: 10,
                },
              }}
              sx={lightFieldStyle}
            />

            <Typography
              sx={{
                color: s.sectionDescriptionColor,
                fontSize: "0.75rem",
                textAlign: "right",
                mt: -1.5,
              }}
            >
              {testimonial.message.length}/500 characters
            </Typography>

            {feedbackSuccess && (
              <Alert severity="success">
                {feedbackSuccess}
              </Alert>
            )}

            {feedbackError && (
              <Alert severity="error">
                {feedbackError}
              </Alert>
            )}

            {/* SUBMIT BUTTON */}
            <Button
              type="submit"
              variant="contained"
              disabled={feedbackLoading}
              endIcon={
                feedbackLoading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <Favorite />
                )
              }
              sx={primaryButtonStyle}
            >
              {feedbackLoading
                ? "Submitting..."
                : s.feedbackButtonText}
            </Button>

            <Typography
              sx={{
                color: s.sectionDescriptionColor,
                fontSize: "0.8rem",
                lineHeight: 1.7,
                textAlign: "center",
              }}
            >
              {s.feedbackNote}
            </Typography>
          </Box>
        </Box>

        {/* BOTTOM MESSAGE */}
        <Box
          sx={{
            mt: 4,
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              color: s.sectionDescriptionColor,
              fontSize: "0.85rem",
            }}
          >
            {s.bottomMessage}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
