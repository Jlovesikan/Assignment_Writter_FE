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
import getFooter  from "../services/footerService";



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
        console.error("Failed to fetch footer:", error);
      }
    };

    fetchFooter();
  }, []);

  if (!footer) {
    return null;
  }

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#E9D5FF",
        color: "#581C87",
      }}
    >
      <Container maxWidth="lg" sx={{paddingTop:2,paddingBottom:1}}>
        <Grid container spacing={4}>
          
          {/* Website Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: "#581C87",
                mb: 3,
              }}
            >
              {footer.websiteName}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#6B21A8",
                lineHeight: 1.8,
                maxWidth: 350,
              }}
            >
              {footer.description}
            </Typography>

            {/* Social Links */}
            <Stack direction="row" spacing={1.5} sx={{ mt: 3 }}>
              {footer.socialLinks?.facebook && (
                <Link
                  href={footer.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "#581C87" }}
                >
                  <Facebook />
                </Link>
              )}

              {footer.socialLinks?.instagram && (
                <Link
                  href={footer.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "#581C87" }}
                >
                  <Instagram />
                </Link>
              )}

              {footer.socialLinks?.linkedin && (
                <Link
                  href={footer.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "#581C87" }}
                >
                  <LinkedIn />
                </Link>
              )}

              {footer.socialLinks?.youtube && (
                <Link
                  href={footer.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "#581C87" }}
                >
                  <YouTube />
                </Link>
              )}
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: "#581C87",
                mb: 2,
              }}
            >
              Quick Links
            </Typography>

            <Stack spacing={1.2}>
              {footer.quickLinks?.map((item, index) => (
                <Link
                  key={index}
                  component={RouterLink}
                  to={item.link}
                  underline="none"
                  sx={{
                    color: "#6B21A8",
                    "&:hover": {
                      color: "#581C87",
                    },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Services */}
          <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: "#581C87",
                mb: 2,
              }}
            >
              Services
            </Typography>

            <Stack spacing={1.2}>
              {footer.services?.map((item, index) => (
                <Link
                  key={index}
                  component={RouterLink}
                  to={item.link}
                  underline="none"
                  sx={{
                    color: "#6B21A8",
                    "&:hover": {
                      color: "#581C87",
                    },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Contact */}
          <Grid size={{ xs: 12, md: 3.5 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: "#581C87",
                mb: 2,
              }}
            >
              Contact Us
            </Typography>

            <Stack spacing={1.5}>
              {footer.email && (
                <Stack  spacing={1}
                 sx={{
                  display:"flex",
                  alignItems:"center",
                  flexDirection:"row",
                 }}
                 >
                  <Email
                    fontSize="small"
                    sx={{ color: "#7E22CE" }}
                  />

                  <Typography
                    variant="body2"
                    sx={{ color: "#6B21A8" }}
                  >
                    {footer.email}
                  </Typography>
                </Stack>
              )}

              {footer.phone && (
                <Stack 
                spacing={1}
                 sx={{
                  display:"flex",
                  alignItems:"center",
                  flexDirection:"row",
                 }}
                 >
                  <Phone
                    fontSize="small"
                    sx={{ color: "#7E22CE" }}
                  />

                  <Typography
                    variant="body2"
                    sx={{ color: "#6B21A8" }}
                  >
                    {footer.phone}
                  </Typography>
                </Stack>
              )}

              {footer.address && (
                <Stack
                  spacing={1}
                 sx={{
                  display:"flex",
                  alignItems:"center",
                  flexDirection:"row",
                 }}
                >
                  <LocationOn
                    fontSize="small"
                    sx={{
                      color: "#7E22CE",
                      mt: 0.2,
                    }}
                  />

                  <Typography
                    variant="body2"
                    sx={{ color: "#6B21A8" }}
                  >
                    {footer.address}
                  </Typography>
                </Stack>
              )}
            </Stack>
          </Grid>
        </Grid>

        <Divider
          sx={{
            my: 2,
            borderColor: "#D8B4FE",
          }}
        />

       <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 2,
        flexWrap: "wrap",
      }}
      >
          {/* Copyright - Left */}
          <Typography
            variant="body2"
            sx={{
              color: "#7E22CE",
            }}
          >
            {footer.copyrightText}
          </Typography>

          {/* Tagline - Right */}
          <Typography
            variant="body2"
            sx={{
              color: "#7E22CE",
              fontWeight: 500,
              textAlign: { xs: "left", sm: "right" },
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