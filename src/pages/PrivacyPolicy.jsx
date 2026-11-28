
import {
  Box,
  CircularProgress,
  Container,
  Typography,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import { useEffect, useState } from "react";

import { getPrivacyPolicy } from "../services/privacyPolicyService";

const PrivacyPolicy = () => {
  const [privacyPolicy, setPrivacyPolicy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPrivacyPolicy = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPrivacyPolicy();

        if (response.success) {
          setPrivacyPolicy(response.privacyPolicy);
        } else {
          setError("Privacy Policy data not found");
        }
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load Privacy Policy"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPrivacyPolicy();
  }, []);

  return (
    <Box sx={{ backgroundColor: "#FAF5FF", minHeight: "100vh" }}>

      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 50%, #D8B4FE 100%)",
          py: { xs: 8, md: 12 },
          textAlign: "center",
        }}
      >
        {/* Decorative Circles */}
        <Box
          sx={{
            position: "absolute",
            width: 220,
            height: 220,
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.2)",
            top: -90,
            left: -60,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 280,
            height: 280,
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.15)",
            bottom: -150,
            right: -60,
          }}
        />

        <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>

          {/* Hero Label */}
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              backgroundColor: "rgba(255,255,255,0.65)",
              border: "1px solid rgba(255,255,255,0.8)",
              borderRadius: 10,
              px: 2.5,
              py: 1,
              mb: 3,
              boxShadow: "0 4px 15px rgba(147,51,234,0.12)",
            }}
          >
            <AutoAwesomeIcon
              sx={{
                color: "#9333EA",
                fontSize: 19,
                filter: "drop-shadow(0 0 5px rgba(168,85,247,0.7))",
              }}
            />

            <Typography
              sx={{
                color: "#7E22CE",
                fontWeight: 800,
                fontSize: "0.78rem",
                letterSpacing: 1.5,
              }}
            >
              YOUR PRIVACY MATTERS
            </Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              color: "#581C87",
              fontWeight: 800,
              fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.8rem" },
              letterSpacing: "-1.5px",
              mb: 2,
            }}
          >
            Privacy Policy
          </Typography>

          <Typography
            sx={{
              color: "#6B4B7A",
              maxWidth: 650,
              mx: "auto",
              lineHeight: 1.9,
              fontSize: { xs: "0.95rem", md: "1.08rem" },
            }}
          >
            Learn how we collect, use, and protect your personal
            information when you use our assignment writing services.
          </Typography>

          <Box
            sx={{
              width: 65,
              height: 4,
              borderRadius: 5,
              backgroundColor: "#9333EA",
              mx: "auto",
              mt: 3,
            }}
          />
        </Container>
      </Box>

      {/* Loading UI */}
      {loading && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: 12,
            gap: 2,
          }}
        >
          <CircularProgress
            size={45}
            thickness={4}
            sx={{ color: "#9333EA" }}
          />

          <Typography
            sx={{
              color: "#806B91",
              fontWeight: 600,
              fontSize: "0.95rem",
            }}
          >
            Loading Privacy Policy...
          </Typography>
        </Box>
      )}

      {/* Error UI */}
      {!loading && error && (
        <Container maxWidth="md">
          <Box
            sx={{
              textAlign: "center",
              py: 12,
              px: 3,
            }}
          >
            <Box
              sx={{
                width: 75,
                height: 75,
                borderRadius: "50%",
                backgroundColor: "#FEE2E2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <Typography sx={{ fontSize: "2rem" }}>
                !
              </Typography>
            </Box>

            <Typography
              sx={{
                color: "#DC2626",
                fontWeight: 700,
                fontSize: "1.05rem",
              }}
            >
              {error}
            </Typography>
          </Box>
        </Container>
      )}

      {/* Privacy Policy Content */}
      {!loading && !error && privacyPolicy && (
        <Container maxWidth="lg">
          <Box
            sx={{
              py: { xs: 5, md: 9 },
              px: { xs: 0, md: 2 },
            }}
          >
            {/* Introduction Card */}
            <Box
              sx={{
                background:
                  "linear-gradient(135deg, #FFFFFF 0%, #F5EDFF 100%)",
                border: "1px solid #E9D5FF",
                borderRadius: { xs: 3, md: 4 },
                p: { xs: 3, md: 5 },
                mb: 5,
                boxShadow: "0 8px 30px rgba(88, 28, 135, 0.05)",
              }}
            >
              <Typography
                sx={{
                  color: "#9333EA",
                  fontWeight: 800,
                  fontSize: "0.78rem",
                  letterSpacing: 1.5,
                  mb: 1.5,
                  textAlign: "center",
                }}
              >
                YOUR INFORMATION IS IMPORTANT
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  color: "#581C87",
                  fontWeight: 800,
                  fontSize: { xs: "1.5rem", md: "2rem" },
                  textAlign: "center",
                  mb: 2.5,
                }}
              >
                {privacyPolicy.title}
              </Typography>

              <Typography
                sx={{
                  color: "#6B6375",
                  textAlign: "center",
                  lineHeight: 2,
                  fontSize: { xs: "0.92rem", md: "1rem" },
                  maxWidth: 850,
                  mx: "auto",
                }}
              >
                Please read our privacy policy carefully to understand
                how we handle your information.
              </Typography>
            </Box>

            {/* Section Heading */}
            <Box sx={{ mb: 3.5 }}>
              <Typography
                sx={{
                  color: "#9333EA",
                  fontWeight: 800,
                  fontSize: "0.78rem",
                  letterSpacing: 1.5,
                  mb: 1,
                }}
              >
                PRIVACY & DATA PROTECTION
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  color: "#581C87",
                  fontWeight: 800,
                  fontSize: { xs: "1.6rem", md: "2rem" },
                }}
              >
                How We Protect Your Privacy
              </Typography>

              <Box
                sx={{
                  width: 55,
                  height: 4,
                  borderRadius: 5,
                  backgroundColor: "#A855F7",
                  mt: 1.5,
                }}
              />
            </Box>

            {/* Privacy Policy Sections */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2.5,
              }}
            >
              {privacyPolicy.sections?.map((section, index) => (
                <Box
                  key={section._id || index}
                  sx={{
                    display: "flex",
                    gap: { xs: 2, md: 3 },
                    alignItems: "flex-start",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E9D5FF",
                    borderRadius: 3,
                    p: { xs: 2.5, md: 3.5 },
                    boxShadow: "0 4px 18px rgba(88, 28, 135, 0.04)",
                    transition: "all 0.3s ease",

                    "&:hover": {
                      borderColor: "#C084FC",
                      transform: "translateY(-4px)",
                      boxShadow: "0 12px 28px rgba(88, 28, 135, 0.09)",
                    },
                  }}
                >
                  {/* Number */}
                  <Box
                    sx={{
                      minWidth: { xs: 38, md: 46 },
                      height: { xs: 38, md: 46 },
                      borderRadius: 2.5,
                      background:
                        "linear-gradient(135deg, #9333EA, #C084FC)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 10px rgba(147, 51, 234, 0.2)",
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#FFFFFF",
                        fontWeight: 800,
                        fontSize: { xs: "0.9rem", md: "1rem" },
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Typography>
                  </Box>

                  {/* Section Content */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "#581C87",
                        fontWeight: 800,
                        fontSize: { xs: "1rem", md: "1.15rem" },
                        mb: 1.2,
                      }}
                    >
                      {section.heading}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#6B6375",
                        fontSize: { xs: "0.9rem", md: "0.96rem" },
                        lineHeight: 2,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {section.description}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Last Updated Date */}
            <Box
              sx={{
                mt: 5,
                p: { xs: 2.5, md: 3 },
                borderRadius: 3,
                backgroundColor: "#F3E8FF",
                border: "1px solid #E9D5FF",
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Typography
                sx={{
                  color: "#581C87",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                }}
              >
                Last Updated
              </Typography>

              <Typography
                sx={{
                  color: "#806B91",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                {new Date(privacyPolicy.updatedAt).toLocaleDateString(
                  "en-GB",
                  {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }
                )}
              </Typography>
            </Box>
          </Box>
        </Container>
      )}
    </Box>
  );
};

export default PrivacyPolicy;
