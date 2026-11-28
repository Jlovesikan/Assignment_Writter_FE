
import { useEffect, useState } from "react";

import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Divider,
  Stack,
} from "@mui/material";

import {
  Facebook,
  Instagram,
  LinkedIn,
  YouTube,
  Email,
  Phone,
  LocationOn,
} from "@mui/icons-material";

import { Link as RouterLink } from "react-router-dom";
import { getFooter } from "../services/footerService";

const PRIMARY = "#581C87";
const SECONDARY = "#6B21A8";
const ICON_COLOR = "#7E22CE";
const BORDER_COLOR = "#D8B4FE";

const Footer = () => {
  const [footer, setFooter] = useState(null);

  useEffect(() => {
    const fetchFooter = async () => {
      try {
        const data = await getFooter();

        if (data.success) {
          setFooter(data.footer);
        }
      } catch (error) {
        console.error("Footer loading error:", error);
      }
    };

    fetchFooter();
  }, []);

  if (!footer) return null;

  const footerLinkStyle = {
    color: SECONDARY,
    fontSize: "0.9rem",
    textDecoration: "none",
    width: "fit-content",
    transition: "all 0.3s ease",

    "&:hover": {
      color: "#9333EA",
      transform: "translateX(4px)",
    },
  };

  const headingStyle = {
    color: PRIMARY,
    fontSize: "1rem",
    fontWeight: 800,
    mb: 2.5,
    letterSpacing: 0.2,
  };

  const socialIconStyle = {
    width: 39,
    height: 39,
    borderRadius: "12px",
    backgroundColor: "rgba(255,255,255,0.65)",
    border: "1px solid #E9D5FF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: ICON_COLOR,
    transition: "all 0.3s ease",

    "&:hover": {
      color: "#FFFFFF",
      backgroundColor: "#9333EA",
      borderColor: "#9333EA",
      transform: "translateY(-4px)",
      boxShadow: "0 6px 15px rgba(147,51,234,0.25)",
    },

    "& svg": {
      fontSize: "1.2rem",
    },
  };

  const contactIconStyle = {
    width: 37,
    height: 37,
    minWidth: 37,
    borderRadius: "11px",
    backgroundColor: "#D8B4FE",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: ICON_COLOR,
    border: "1px solid #E9D5FF",
    transition: "all 0.3s ease",
  };

  const socialLinks = [
    {
      name: "Facebook",
      url: footer.socialLinks?.facebook,
      icon: <Facebook />,
    },
    {
      name: "Instagram",
      url: footer.socialLinks?.instagram,
      icon: <Instagram />,
    },
    {
      name: "LinkedIn",
      url: footer.socialLinks?.linkedin,
      icon: <LinkedIn />,
    },
    {
      name: "YouTube",
      url: footer.socialLinks?.youtube,
      icon: <YouTube />,
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 50%, #F5EDFF 100%)",
        color: PRIMARY,
        borderTop: "1px solid #E9D5FF",
      }}
    >
      {/* Decorative Background */}
      <Box
        sx={{
          position: "absolute",
          width: 250,
          height: 250,
          borderRadius: "50%",
          backgroundColor: "rgba(192,132,252,0.12)",
          top: -130,
          right: -70,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 200,
          height: 200,
          borderRadius: "50%",
          backgroundColor: "rgba(255,255,255,0.25)",
          bottom: -120,
          left: -70,
          pointerEvents: "none",
        }}
      />

      <Container
        sx={{
          position: "relative",
          zIndex: 1,
          pt: { xs: 5, md: 2 },
          pb: 2,
          maxWidth: {
            xs: "85%",
            md: "1200px",
            lg: "1280px",
          },
          mx: "auto",
        }}
      >
        {/* Main Footer Content */}
        <Grid container spacing={{ xs: 4, md: 3 }}>

          {/* Website Information */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              sx={{
                ...headingStyle,
                fontSize: "1.25rem",
                mb: 2,
              }}
            >
              {footer.websiteName}
            </Typography>

            <Typography
              sx={{
                color: SECONDARY,
                fontSize: "0.9rem",
                lineHeight: 1.9,
                mb: 2.5,
                maxWidth: 280,
              }}
            >
              {footer.description}
            </Typography>

            {/* Social Media */}
            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1.2,
              }}
            >
              {socialLinks.map(
                (social) =>
                  social.url && (
                    <Link
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      underline="none"
                      sx={socialIconStyle}
                    >
                      {social.icon}
                    </Link>
                  )
              )}
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid
            size={{ xs: 12, sm: 6, md: 3 }}
            sx={{
              px: 5,
              display: {
                xs: "none",
                md: "block",
              },
            }}
          >
            <Typography sx={headingStyle}>
              Quick Links
            </Typography>

            <Stack
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              {footer.quickLinks?.map((item, index) => (
                <Link
                  key={index}
                  component={RouterLink}
                  to={item.link}
                  underline="none"
                  sx={footerLinkStyle}
                >
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Services */}
          <Grid
            size={{ xs: 12, sm: 6, md: 3 }}
            sx={{
              display: {
                xs: "none",
                md: "block",
              },
            }}
          >
            <Typography sx={headingStyle}>
              Our Services
            </Typography>

            <Stack
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              {footer.services?.map((item, index) => (
                <Link
                  key={index}
                  component={RouterLink}
                  to={item.link}
                  underline="none"
                  sx={footerLinkStyle}
                >
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Contact Information */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography sx={headingStyle}>
              Contact Us
            </Typography>

            <Stack
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              {footer.email && (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <Box sx={contactIconStyle}>
                    <Email sx={{ fontSize: "1.15rem" }} />
                  </Box>

                  <Link
                    href={`mailto:${footer.email}`}
                    underline="none"
                    sx={{
                      ...footerLinkStyle,
                      fontSize: "0.85rem",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {footer.email}
                  </Link>
                </Box>
              )}

              {footer.phone && (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <Box sx={contactIconStyle}>
                    <Phone sx={{ fontSize: "1.15rem" }} />
                  </Box>

                  <Link
                    href={`tel:${footer.phone}`}
                    underline="none"
                    sx={{
                      ...footerLinkStyle,
                      fontSize: "0.85rem",
                    }}
                  >
                    {footer.phone}
                  </Link>
                </Box>
              )}

              {footer.address && (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.5,
                  }}
                >
                  <Box sx={contactIconStyle}>
                    <LocationOn sx={{ fontSize: "1.15rem" }} />
                  </Box>

                  <Typography
                    sx={{
                      color: SECONDARY,
                      fontSize: "0.85rem",
                      lineHeight: 1.8,
                      pt: 0.5,
                    }}
                  >
                    {footer.address}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Grid>
        </Grid>

        {/* Footer Divider */}
        <Divider
          sx={{
            my: 1,
            borderColor: BORDER_COLOR,
            opacity: 0.8,
          }}
        />

        {/* Footer Bottom */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr auto 1fr",
            },
            alignItems: "center",
            gap: 2.5,
            pb: 1,
          }}
        >
          {/* Copyright */}
          <Typography
            sx={{
              color: ICON_COLOR,
              fontSize: "0.8rem",
              fontWeight: 500,
              textAlign: {
                xs: "center",
                md: "left",
              },
            }}
          >
            {footer.copyrightText}
          </Typography>

          {/* Privacy and Terms */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2.5,
            }}
          >
            <Link
              component={RouterLink}
              to={footer.privacyPolicyLink || "/privacy-policy"}
              underline="none"
              sx={{
                ...footerLinkStyle,
                fontSize: "0.82rem",
                fontWeight: 600,
              }}
            >
              Privacy Policy
            </Link>

            <Box
              sx={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                backgroundColor: "#C084FC",
              }}
            />

            <Link
              component={RouterLink}
              to={footer.termsLink || "/terms-and-conditions"}
              underline="none"
              sx={{
                ...footerLinkStyle,
                fontSize: "0.82rem",
                fontWeight: 600,
              }}
            >
              Terms & Conditions
            </Link>
          </Box>

          {/* Tagline */}
          <Typography
            sx={{
              color: ICON_COLOR,
              fontSize: "0.8rem",
              fontWeight: 600,
              textAlign: {
                xs: "center",
                md: "right",
              },
            }}
          >
            {footer.tagline}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
