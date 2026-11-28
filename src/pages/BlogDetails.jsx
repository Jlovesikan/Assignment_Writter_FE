
import { useEffect, useState } from "react";

import {
  Box,
  Container,
  Typography,
  Button,
  CircularProgress,
  Stack,
  Paper,
  Divider,
} from "@mui/material";

import {
  AutoAwesome,
  ArrowBack,
  CalendarMonth,
  Person,
  ArticleOutlined,
  ArrowUpward,
} from "@mui/icons-material";

import { useNavigate, useParams } from "react-router-dom";

import { getBlogBySlug } from "../services/blogService";
import { IMAGE_BASE_URL } from "../services/api";

const PRIMARY = "#581C87";
const SECONDARY = "#9333EA";
const PAGE_BG = "#FAF5FF";
const LIGHT_PURPLE = "#EDE9FE";
const TEXT = "#6B6375";
const BORDER = "#DDD6FE";

const BlogDetails = () => {
  const navigate = useNavigate();
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogDetails = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getBlogBySlug(slug);

        if (response.success && response.getoneblog) {
          setBlog(response.getoneblog);
        } else {
          setBlog(null);
        }
      } catch (err) {
        console.error("Blog Details Fetch Error:", err);
        setError("Unable to load this article. Please try again later.");
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlogDetails();
    }
  }, [slug]);

  const getImageUrl = (image) => {
    if (!image) return "/placeholder-blog.jpg";

    return `${IMAGE_BASE_URL}/${image.replace(/\\/g, "/")}`;
  };

  const publishedDate = blog?.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Recently published";

  // LOADING
  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "75vh",
          bgcolor: PAGE_BG,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <CircularProgress
          size={42}
          sx={{
            color: SECONDARY,
          }}
        />

        <Typography
          sx={{
            color: PRIMARY,
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Loading article...
        </Typography>
      </Box>
    );
  }

  // BLOG NOT FOUND
  if (!blog) {
    return (
      <Box
        sx={{
          minHeight: "75vh",
          bgcolor: PAGE_BG,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            maxWidth: 450,
            width: "100%",
            p: { xs: 3, md: 5 },
            textAlign: "center",
            bgcolor: "#FFFFFF",
            border: `1px solid ${BORDER}`,
            borderRadius: 4,
          }}
        >
          <ArticleOutlined
            sx={{
              fontSize: 65,
              color: "#C084FC",
              mb: 2,
            }}
          />

          <Typography
            variant="h5"
            sx={{
              color: PRIMARY,
              fontWeight: 800,
              mb: 1.5,
            }}
          >
            Blog Not Found!
          </Typography>

          <Typography
            sx={{
              color: TEXT,
              fontSize: 14,
              lineHeight: 1.8,
              mb: 3,
            }}
          >
            {error || "Sorry, this article is currently unavailable."}
          </Typography>

          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate("/blog")}
            sx={{
              bgcolor: SECONDARY,
              color: "#FFFFFF",
              px: 3,
              py: 1.2,
              borderRadius: 2,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                bgcolor: PRIMARY,
              },
            }}
          >
            Back to Blog
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: PAGE_BG,
        overflow: "hidden",
      }}
    >
      {/* HERO SECTION */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #F3E8FF 0%, #EDE9FE 50%, #C084FC 100%)",
          py: { xs: 7, md: 10 },
          px: 2,
        }}
      >
        {/* Decorative Circle */}
        <Box
          sx={{
            position: "absolute",
            width: 250,
            height: 250,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.25)",
            top: -100,
            right: -60,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 170,
            height: 170,
            borderRadius: "50%",
            bgcolor: "rgba(147,51,234,0.10)",
            bottom: -90,
            left: "8%",
          }}
        />

        <Container
          maxWidth="md"
          sx={{
            position: "relative",
            zIndex: 1,
          }}
        >
          <Stack
            spacing={2.5}
            sx={{
              alignItems: "center",
              textAlign: "center",
            }}
          >
            {/* CATEGORY */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                bgcolor: "rgba(255,255,255,0.75)",
                border: "1px solid rgba(255,255,255,0.9)",
                borderRadius: 20,
                px: 2.5,
                py: 1,
              }}
            >
              <AutoAwesome
                sx={{
                  color: SECONDARY,
                  fontSize: 17,
                }}
              />

              <Typography
                sx={{
                  color: PRIMARY,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 1.8,
                }}
              >
                {blog.category || "OUR BLOG"}
              </Typography>
            </Box>

            {/* TITLE */}
            <Typography
              variant="h1"
              sx={{
                color: PRIMARY,
                fontWeight: 900,
                fontSize: {
                  xs: "2rem",
                  sm: "2.7rem",
                  md: "3.5rem",
                },
                lineHeight: 1.2,
                overflowWrap: "anywhere",
              }}
            >
              {blog.title}
            </Typography>

            {/* DESCRIPTION */}
            {blog.description && (
              <Typography
                sx={{
                  color: "#6B537D",
                  maxWidth: 700,
                  mx: "auto",
                  lineHeight: 1.9,
                  fontSize: {
                    xs: 14,
                    md: 16,
                  },
                }}
              >
                {blog.description}
              </Typography>
            )}

            <Box
              sx={{
                width: 60,
                height: 4,
                borderRadius: 5,
                bgcolor: SECONDARY,
                mt: 1,
              }}
            />
          </Stack>
        </Container>
      </Box>

      {/* BLOG CONTENT */}
      <Box
        sx={{
          py: { xs: 5, md: 9 },
        }}
      >
        <Container maxWidth="md">
          {/* BACK BUTTON */}
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate("/blog")}
            sx={{
              mb: 3,
              color: PRIMARY,
              fontWeight: 700,
              fontSize: 13,
              textTransform: "none",
              borderRadius: 2,
              px: 2,
              py: 1,
              "&:hover": {
                bgcolor: LIGHT_PURPLE,
              },
            }}
          >
            Back to Articles
          </Button>

          {/* FEATURED IMAGE */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              overflow: "hidden",
              borderRadius: { xs: 3, md: 4 },
              bgcolor: LIGHT_PURPLE,
              boxShadow: "0 15px 40px rgba(88,28,135,0.10)",
              mb: 4,
            }}
          >
            <Box
              component="img"
              src={getImageUrl(blog.image)}
              alt={blog.title || "Blog article"}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/placeholder-blog.jpg";
              }}
              sx={{
                width: "100%",
                height: {
                  xs: 240,
                  sm: 350,
                  md: 440,
                },
                objectFit: "cover",
                display: "block",
              }}
            />
          </Box>

          {/* AUTHOR INFORMATION */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, md: 2.5 },
              bgcolor: "#FFFFFF",
              border: `1px solid ${BORDER}`,
              borderRadius: 3,
              mb: 4,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              {/* AUTHOR */}
              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    bgcolor: LIGHT_PURPLE,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Person
                    sx={{
                      color: SECONDARY,
                      fontSize: 28,
                    }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color: PRIMARY,
                      fontSize: 14,
                      fontWeight: 800,
                    }}
                  >
                    {blog.author || "Admin"}
                  </Typography>

                  <Typography
                    sx={{
                      color: TEXT,
                      fontSize: 12,
                    }}
                  >
                    Article Author
                  </Typography>
                </Box>
              </Stack>

              {/* PUBLISHED DATE */}
              <Stack
                direction="row"
                spacing={1}
                sx={{
                  alignItems: "center",
                }}
              >
                <CalendarMonth
                  sx={{
                    color: SECONDARY,
                    fontSize: 19,
                  }}
                />

                <Box>
                  <Typography
                    sx={{
                      color: TEXT,
                      fontSize: 11,
                    }}
                  >
                    Published on
                  </Typography>

                  <Typography
                    sx={{
                      color: PRIMARY,
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    {publishedDate}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </Paper>

          {/* ARTICLE CONTENT */}
          <Paper
            elevation={0}
            sx={{
              p: {
                xs: 2.5,
                sm: 3.5,
                md: 5,
              },
              bgcolor: "#FFFFFF",
              border: `1px solid ${BORDER}`,
              borderRadius: 4,
            }}
          >
            {/* ARTICLE HEADING */}
            <Stack
              direction="row"
              spacing={1.5}
              sx={{
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box
                sx={{
                  width: 45,
                  height: 45,
                  borderRadius: 2.5,
                  bgcolor: LIGHT_PURPLE,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArticleOutlined
                  sx={{
                    color: SECONDARY,
                    fontSize: 25,
                  }}
                />
              </Box>

              <Typography
                variant="h5"
                sx={{
                  color: PRIMARY,
                  fontWeight: 800,
                  fontSize: {
                    xs: 20,
                    md: 25,
                  },
                }}
              >
                Article Content
              </Typography>
            </Stack>

            <Divider
              sx={{
                borderColor: BORDER,
                mb: 3,
              }}
            />

            {/* ARTICLE TEXT */}
            <Typography
              sx={{
                color: TEXT,
                fontSize: {
                  xs: 14,
                  md: 16,
                },
                lineHeight: 2.1,
                whiteSpace: "pre-line",
                overflowWrap: "anywhere",
              }}
            >
              {blog.content}
            </Typography>

            {/* ARTICLE FOOTER */}
            <Divider
              sx={{
                borderColor: BORDER,
                mt: 4,
                mb: 3,
              }}
            />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Typography
                sx={{
                  color: SECONDARY,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                Thank you for reading!
              </Typography>

              <Button
                endIcon={<ArrowUpward />}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                sx={{
                  color: PRIMARY,
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: LIGHT_PURPLE,
                  },
                }}
              >
                Back to Top
              </Button>
            </Box>
          </Paper>

          {/* BOTTOM BACK BUTTON */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mt: 5,
            }}
          >
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate("/blog")}
              sx={{
                background:
                  "linear-gradient(135deg, #9333EA, #7E22CE)",
                color: "#FFFFFF",
                px: 4,
                py: 1.4,
                borderRadius: 2.5,
                fontWeight: 800,
                fontSize: 14,
                textTransform: "none",
                boxShadow: "0 7px 18px rgba(147,51,234,0.22)",
                transition: "all 0.25s ease",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #7E22CE, #581C87)",
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 22px rgba(88,28,135,0.25)",
                },
              }}
            >
              Back to Blog
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default BlogDetails;
