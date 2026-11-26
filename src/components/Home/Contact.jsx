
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

import {
  createTestimonial,
} from "../../services/testimonialService";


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

        const response = await getContactSection();

        if (response.success) {
          setContactSection(response.contactSection);
        }

      } catch (error) {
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
          response.message || "Your message has been sent successfully."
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
      value: contactSection?.supportEmail,
      link: contactSection?.supportEmail
        ? `mailto:${contactSection.supportEmail}`
        : null,
    },
    {
      icon: <Phone />,
      title: "Call Us",
      value: contactSection?.phoneNumber,
      link: contactSection?.phoneNumber
        ? `tel:${contactSection.phoneNumber}`
        : null,
    },
    {
      icon: <LocationOn />,
      title: "Location",
      value: contactSection?.location,
      link: null,
    },
    {
      icon: <AccessTime />,
      title: "Working Hours",
      value: contactSection?.workingHours,
      link: null,
    },
  ];


  return (

    <Box
      id="contact"
      sx={{
        background: "linear-gradient(145deg, #F5EDFF 0%, #E9D5FF 50%, #F8F3FF 100%)",
        py: { xs: 7, md: 11 },
      }}
    >

      <Container maxWidth="lg">

        {/* ========================= */}
        {/* CONTACT HEADING */}
        {/* ========================= */}

        <Box
          sx={{
            textAlign: "center",
            mb: { xs: 5, md: 7 },
          }}
        >

          <Typography
            sx={{
              color: "#9333EA",
              fontWeight: 800,
              fontSize: "0.8rem",
              letterSpacing: 3,
              mb: 1.5,
            }}
          >
            LET'S CONNECT
          </Typography>

          <Typography
            sx={{
              color: "#3B0764",
              fontWeight: 800,
              fontSize: { xs: "2rem", md: "3rem" },
              letterSpacing: "-1px",
              mb: 1.5,
            }}
          >
            Get In Touch With Us
          </Typography>

          <Typography
            sx={{
              color: "#6B4A85",
              maxWidth: 650,
              mx: "auto",
              lineHeight: 1.8,
              fontSize: { xs: "0.9rem", md: "1rem" },
            }}
          >
            Have a question or need assistance?
            Our team is always ready to help you.
            Send us a message and we will get back to you soon.
          </Typography>

          <Box
            sx={{
              width: 75,
              height: 4,
              borderRadius: 5,
              background: "linear-gradient(90deg, #9333EA, #C084FC)",
              mx: "auto",
              mt: 2.5,
            }}
          />

        </Box>


        {/* ========================= */}
        {/* CONTACT MAIN LAYOUT */}
        {/* ========================= */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "0.9fr 1.1fr",
            },
            borderRadius: 5,
            overflow: "hidden",
            backgroundColor: "#FFFFFF",
            boxShadow: "0 15px 55px rgba(88,28,135,0.12)",
            border: "1px solid #E9D5FF",
          }}
        >

          {/* LEFT SIDE */}
          <Box
            sx={{
              background: "linear-gradient(145deg, #581C87, #7E22CE, #9333EA)",
              color: "#FFFFFF",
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

              <Alert severity="error">
                {sectionError}
              </Alert>

            ) : contactSection ? (

              <>

                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "1.8rem", md: "2.2rem" },
                    lineHeight: 1.3,
                    mb: 2,
                  }}
                >
                  {contactSection.contactHeading}
                </Typography>

                <Typography
                  sx={{
                    color: "#E9D5FF",
                    lineHeight: 1.9,
                    mb: 4,
                  }}
                >
                  {contactSection.contactDescription}
                </Typography>


                {/* CONTACT DETAILS */}

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                  }}
                >

                  {contactItems.map((item, index) => (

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
                            backgroundColor: "rgba(255,255,255,0.15)",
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
                              color: "#E9D5FF",
                              fontSize: "0.9rem",
                              lineHeight: 1.7,
                              textDecoration: "none",
                              overflowWrap: "anywhere",
                              "&:hover": {
                                color: "#FFFFFF",
                              },
                            }}
                          >
                            {item.value}
                          </Typography>

                        </Box>

                      </Box>

                    )

                  ))}

                </Box>

              </>

            ) : (

              <Typography>
                Contact information is not available.
              </Typography>

            )}

          </Box>


          {/* RIGHT SIDE - CONTACT FORM */}
          <Box
            sx={{
              backgroundColor: "#FFFFFF",
              p: { xs: 3, sm: 4, md: 5 },
            }}
          >

            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: 2.5,
                backgroundColor: "#F3E8FF",
                color: "#9333EA",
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
                color: "#9333EA",
                fontWeight: 800,
                fontSize: "0.8rem",
                letterSpacing: 2,
                mb: 1,
              }}
            >
              SEND US A MESSAGE
            </Typography>

            <Typography
              sx={{
                color: "#3B0764",
                fontWeight: 800,
                fontSize: { xs: "1.8rem", md: "2.3rem" },
                mb: 1.5,
              }}
            >
              Get In Touch
            </Typography>

            <Typography
              sx={{
                color: "#806B91",
                lineHeight: 1.8,
                mb: 4,
                fontSize: "0.92rem",
              }}
            >
              Fill out the form below and our team will get back to you
              as soon as possible.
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
                label="Your Name"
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
                label="Email Address"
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
                label="Your Message"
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
                <Alert severity="success">
                  {success}
                </Alert>
              )}

              {error && (
                <Alert severity="error">
                  {error}
                </Alert>
              )}


              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                endIcon={
                  loading
                    ? <CircularProgress size={20} color="inherit" />
                    : <Send />
                }
                sx={primaryButtonStyle}
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>

            </Box>

          </Box>

        </Box>


        {/* ========================= */}
        {/* STUDENT FEEDBACK SECTION */}
        {/* ========================= */}

        <Box
          sx={{
            mt: { xs: 7, md: 10 },
            p: { xs: 3, sm: 4, md: 6 },
            borderRadius: 5,
            backgroundColor: "#FFFFFF",
            border: "1px solid #E9D5FF",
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
                backgroundColor: "#F3E8FF",
                color: "#9333EA",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <RateReview sx={{ fontSize: 32 }} />
            </Box>

            <Typography
              sx={{
                color: "#9333EA",
                fontWeight: 800,
                fontSize: "0.8rem",
                letterSpacing: 2,
                mb: 1,
              }}
            >
              YOUR FEEDBACK MATTERS
            </Typography>

            <Typography
              sx={{
                color: "#3B0764",
                fontWeight: 800,
                fontSize: { xs: "1.8rem", md: "2.5rem" },
                mb: 1.5,
              }}
            >
              Share Your Experience
            </Typography>

            <Typography
              sx={{
                color: "#806B91",
                fontSize: "0.95rem",
                lineHeight: 1.8,
                maxWidth: 600,
                mx: "auto",
              }}
            >
              Your opinion helps us improve our assignment writing service
              and helps other students make better decisions.
            </Typography>

          </Box>


          <Divider
            sx={{
              mb: 4,
              borderColor: "#F0E2FF",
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
              label="Your Name"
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
              label="Your Role"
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
                backgroundColor: "#FAF5FF",
                border: "1px solid #E9D5FF",
                textAlign: "center",
              }}
            >

              <Typography
                sx={{
                  color: "#3B0764",
                  fontWeight: 700,
                  mb: 1.5,
                }}
              >
                Rate Your Experience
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
                      color: "#F59E0B",
                      fontSize: 38,
                    }}
                  />
                }
                emptyIcon={
                  <Star
                    sx={{
                      color: "#D8C6E8",
                      fontSize: 38,
                    }}
                  />
                }
              />

              <Typography
                sx={{
                  color: "#806B91",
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
              label="Share Your Feedback"
              name="message"
              value={testimonial.message}
              onChange={handleFeedbackChange}
              required
              disabled={feedbackLoading}
              multiline
              rows={5}
              variant="outlined"
              placeholder="Tell us about your experience..."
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
                color: "#806B91",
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
                feedbackLoading
                  ? <CircularProgress size={20} color="inherit" />
                  : <Favorite />
              }
              sx={primaryButtonStyle}
            >
              {feedbackLoading
                ? "Submitting..."
                : "Submit Feedback"}
            </Button>

            <Typography
              sx={{
                color: "#806B91",
                fontSize: "0.8rem",
                lineHeight: 1.7,
                textAlign: "center",
              }}
            >
              Your feedback will be reviewed by our team before
              appearing on our website.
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
              color: "#6B4A85",
              fontSize: "0.85rem",
            }}
          >
            Thank you for choosing our Assignment Writing Service.
          </Typography>
        </Box>

      </Container>

    </Box>

  );

};


// =================================
// LIGHT TEXTFIELD STYLE
// =================================

const lightFieldStyle = {

  "& .MuiOutlinedInput-root": {
    backgroundColor: "#F3E8FF",
    borderRadius: 2.5,
    color: "#3B0764",
    transition: "all 0.25s ease",

    "& fieldset": {
      borderColor: "#E9D5FF",
    },

    "&:hover fieldset": {
      borderColor: "#C084FC",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#9333EA",
      borderWidth: 2,
    },
  },

  "& .MuiInputLabel-root": {
    color: "#806B91",
    fontSize: "0.9rem",
     textAlign: "center",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#9333EA",
  },

  "& .MuiInputBase-input": {
    color: "#3B0764",
    fontSize: "0.95rem",
    
  },

  "& .MuiInputBase-input::placeholder": {
  color: "#A78BB9",
  opacity: 1,
 
},

  // Chrome Autofill background
  "& input:-webkit-autofill": {
    WebkitBoxShadow: "0 0 0 1000px #F3E8FF inset",
    WebkitTextFillColor: "#3B0764",
    caretColor: "#3B0764",
    borderRadius: "inherit",
  },

  "& input:-webkit-autofill:hover": {
    WebkitBoxShadow: "0 0 0 1000px #F3E8FF inset",
    WebkitTextFillColor: "#3B0764",
  },

  "& input:-webkit-autofill:focus": {
    WebkitBoxShadow: "0 0 0 1000px #F3E8FF inset",
    WebkitTextFillColor: "#3B0764",
  },

  // Hide scrollbar without disabling scrolling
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


// =================================
// PRIMARY BUTTON STYLE
// =================================

const primaryButtonStyle = {

  background: "linear-gradient(135deg, #9333EA, #7E22CE)",
  color: "#FFFFFF",
  py: 1.7,
  fontWeight: 700,
  fontSize: "1rem",
  borderRadius: 2.5,
  textTransform: "none",
  boxShadow: "0 5px 15px rgba(147,51,234,0.2)",
  transition: "all 0.3s ease",

  "&:hover": {
    background: "linear-gradient(135deg, #7E22CE, #581C87)",
    transform: "translateY(-2px)",
    boxShadow: "0 8px 20px rgba(88,28,135,0.25)",
  },

  "&:disabled": {
    background: "#C4A5DE",
    color: "#FFFFFF",
  },

};


export default Contact;
