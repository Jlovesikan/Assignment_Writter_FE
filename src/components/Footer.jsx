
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
import{getFooter} from "../services/footerService"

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
    transition: "color 0.3s ease",
    "&:hover": {
      color: "#9333EA",
    },
  };

  const headingStyle = {
    color: PRIMARY,
    fontSize: "1rem",
    fontWeight: 600,
    mb: 2,
  };

  const socialIconStyle = {
    color: ICON_COLOR,
    fontSize: "1.35rem",
    transition: "0.3s",
    "&:hover": {
      color: "#9333EA",
      transform: "translateY(-3px)",
    },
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
        bgcolor: "#E9D5FF",
        color: PRIMARY,
        
      }}
    >
      <Container
       
        sx={{
          pt: 3,
          pb: 1,
          maxWidth: {
            xs: "85%",
            md: "1200px",
            lg: "1280px",
          },
          mx: "auto",
        }}
      >
        {/* Main Footer Content */}
        <Grid container spacing={{ xs: 3, md: 3 }}>

          {/* Website Information */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              sx={{
                ...headingStyle,
                fontSize: "1.1rem",
              }}
            >
              {footer.websiteName}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: SECONDARY,
                lineHeight: 1.7,
                mb: 2,
              }}
            >
              {footer.description}
            </Typography>

            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 1.5,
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
            size={{
              xs: 12, 
              sm: 6, 
              md: 3 
            }}
            sx={{
              px:5,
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
                gap: 1,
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
          size={{ xs: 12,
           sm: 6, 
           md: 3 
           }}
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
                gap: 1,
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
                gap: 1.5,
               
              }}
            >
              {footer.email && (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Email
                    sx={{
                      color: ICON_COLOR,
                      fontSize: "1.2rem",
                    }}
                  />

                  <Link
                    href={`mailto:${footer.email}`}
                    underline="none"
                    sx={footerLinkStyle}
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
                    gap: 1,
                  }}
                >
                  <Phone
                    sx={{
                      color: ICON_COLOR,
                      fontSize: "1.2rem",
                    }}
                  />

                  <Link
                    href={`tel:${footer.phone}`}
                    underline="none"
                    sx={footerLinkStyle}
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
                    gap: 1,
                  }}
                >
                  <LocationOn
                    sx={{
                      color: ICON_COLOR,
                      fontSize: "1.2rem",
                    }}
                  />

                  <Typography
                    variant="body2"
                    sx={{
                      color: SECONDARY,
                      lineHeight: 1.6,
                    }}
                  >
                    {footer.address}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Grid>
        </Grid>

        {/* Footer Bottom */}
        <Divider
          sx={{
            my: 2,
            borderColor: BORDER_COLOR,
          }}
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr auto 1fr",
            },
            alignItems: "center",
            gap: 2,
            pb: 1,
          }}
        >
          {/* Copyright - Left */}
          <Typography
            sx={{
              color: ICON_COLOR,
              fontSize: "0.8rem",
              textAlign: {
                xs: "center",
                md: "left",
              },
            }}
          >
            {footer.copyrightText}
          </Typography>

          {/* Privacy and Terms - Center */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Link
              component={RouterLink}
              to={footer.privacyPolicyLink || "/privacy-policy"}
              underline="none"
              sx={footerLinkStyle}
            >
              Privacy Policy
            </Link>

            <Link
              component={RouterLink}
              to={footer.termsLink || "/terms-and-conditions"}
              underline="none"
              sx={footerLinkStyle}
            >
              Terms & Conditions
            </Link>
          </Box>

          {/* Tagline - Right */}
          <Typography
            sx={{
              color: ICON_COLOR,
              fontSize: "0.8rem",
              fontWeight: 500,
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
