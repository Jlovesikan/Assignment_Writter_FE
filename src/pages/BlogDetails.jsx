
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

import {
  getBlogBySlug,
 getBlogSectionDetails,
} from "../services/blogService";

import { IMAGE_BASE_URL } from "../services/api";

// DEFAULT DESIGN COLORS
const DEFAULT_BLOG_DETAILS_COLORS = {
  pageBackground: "#FAF5FF",

  heroBackground:
    "linear-gradient(135deg, #F3E8FF 0%, #EDE9FE 50%, #C084FC 100%)",

  heroDecorCircleOne: "rgba(255,255,255,0.25)",
  heroDecorCircleTwo: "rgba(147,51,234,0.10)",

  heroBadgeBackground: "rgba(255,255,255,0.75)",
  heroBadgeBorder: "rgba(255,255,255,0.9)",

  heroIconColor: "#9333EA",
  heroCategoryColor: "#581C87",
  heroTitleColor: "#581C87",
  heroDescriptionColor: "#6B537D",
  heroAccentColor: "#9333EA",

  loaderColor: "#9333EA",
  loaderTextColor: "#581C87",

  notFoundBackground: "#FFFFFF",
  notFoundBorderColor: "#DDD6FE",
  notFoundIconColor: "#C084FC",
  notFoundHeadingColor: "#581C87",
  notFoundTextColor: "#6B6375",
  notFoundButtonBackground: "#9333EA",
  notFoundButtonTextColor: "#FFFFFF",
  notFoundButtonHoverColor: "#581C87",

  backButtonColor: "#581C87",
  backButtonHoverBackground: "#EDE9FE",

  imageBackground: "#EDE9FE",
  imageShadow: "0 15px 40px rgba(88,28,135,0.10)",

  authorCardBackground: "#FFFFFF",
  authorCardBorderColor: "#DDD6FE",
  authorAvatarBackground: "#EDE9FE",
  authorIconColor: "#9333EA",
  authorNameColor: "#581C87",
  authorLabelColor: "#6B6375",

  publishedIconColor: "#9333EA",
  publishedLabelColor: "#6B6375",
  publishedDateColor: "#581C87",

  articleCardBackground: "#FFFFFF",
  articleCardBorderColor: "#DDD6FE",
  articleIconBackground: "#EDE9FE",
  articleIconColor: "#9333EA",
  articleHeadingColor: "#581C87",
  articleDividerColor: "#DDD6FE",
  articleTextColor: "#6B6375",
  articleThankYouColor: "#9333EA",

  backToTopColor: "#581C87",
  backToTopHoverBackground: "#EDE9FE",

  bottomButtonBackground:
    "linear-gradient(135deg, #9333EA, #7E22CE)",

  bottomButtonTextColor: "#FFFFFF",

  bottomButtonHoverBackground:
    "linear-gradient(135deg, #7E22CE, #581C87)",

  bottomButtonShadow: "0 7px 18px rgba(147,51,234,0.22)",
  bottomButtonHoverShadow: "0 10px 22px rgba(88,28,135,0.25)",
};

const BlogDetails = () => {
  const navigate = useNavigate();
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // DYNAMIC DESIGN SETTINGS
  const [colors, setColors] = useState(
    DEFAULT_BLOG_DETAILS_COLORS
  );

  // FETCH BLOG DETAILS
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

  // FETCH BLOG DETAILS DESIGN SETTINGS
  useEffect(() => {
    const fetchBlogDetailsColors = async () => {
      try {
        const response = await getBlogSectionDetails();

        if (response.success && response.blogDetailsSection) {
          setColors({
            ...DEFAULT_BLOG_DETAILS_COLORS,
            ...response.blogDetailsSection,
          });
        }
      } catch (err) {
        console.error("Blog Details Settings Fetch Error:", err);
      }
    };

    fetchBlogDetailsColors();
  }, []);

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
          bgcolor: colors.pageBackground,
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
            color: colors.loaderColor,
          }}
        />

        <Typography
          sx={{
            color: colors.loaderTextColor,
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
          bgcolor: colors.pageBackground,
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
            bgcolor: colors.notFoundBackground,
            border: `1px solid ${colors.notFoundBorderColor}`,
            borderRadius: 4,
          }}
        >
          <ArticleOutlined
            sx={{
              fontSize: 65,
              color: colors.notFoundIconColor,
              mb: 2,
            }}
          />

          <Typography
            variant="h5"
            sx={{
              color: colors.notFoundHeadingColor,
              fontWeight: 800,
              mb: 1.5,
            }}
          >
            Blog Not Found!
          </Typography>

          <Typography
            sx={{
              color: colors.notFoundTextColor,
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
              bgcolor: colors.notFoundButtonBackground,
              color: colors.notFoundButtonTextColor,
              px: 3,
              py: 1.2,
              borderRadius: 2,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                bgcolor: colors.notFoundButtonHoverColor,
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
        bgcolor: colors.pageBackground,
        overflow: "hidden",
      }}
    >
      {/* HERO SECTION */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background: colors.heroBackground,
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
            bgcolor: colors.heroDecorCircleOne,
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
            bgcolor: colors.heroDecorCircleTwo,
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
                bgcolor: colors.heroBadgeBackground,
                border: `1px solid ${colors.heroBadgeBorder}`,
                borderRadius: 20,
                px: 2.5,
                py: 1,
              }}
            >
              <AutoAwesome
                sx={{
                  color: colors.heroIconColor,
                  fontSize: 17,
                }}
              />

              <Typography
                sx={{
                  color: colors.heroCategoryColor,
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
                color: colors.heroTitleColor,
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
                  color: colors.heroDescriptionColor,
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
                bgcolor: colors.heroAccentColor,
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
              color: colors.backButtonColor,
              fontWeight: 700,
              fontSize: 13,
              textTransform: "none",
              borderRadius: 2,
              px: 2,
              py: 1,
              "&:hover": {
                bgcolor: colors.backButtonHoverBackground,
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
              bgcolor: colors.imageBackground,
              boxShadow: colors.imageShadow,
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
              bgcolor: colors.authorCardBackground,
              border: `1px solid ${colors.authorCardBorderColor}`,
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
                    bgcolor: colors.authorAvatarBackground,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Person
                    sx={{
                      color: colors.authorIconColor,
                      fontSize: 28,
                    }}
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color: colors.authorNameColor,
                      fontSize: 14,
                      fontWeight: 800,
                    }}
                  >
                    {blog.author || "Admin"}
                  </Typography>

                  <Typography
                    sx={{
                      color: colors.authorLabelColor,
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
                    color: colors.publishedIconColor,
                    fontSize: 19,
                  }}
                />

                <Box>
                  <Typography
                    sx={{
                      color: colors.publishedLabelColor,
                      fontSize: 11,
                    }}
                  >
                    Published on
                  </Typography>

                  <Typography
                    sx={{
                      color: colors.publishedDateColor,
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
              bgcolor: colors.articleCardBackground,
              border: `1px solid ${colors.articleCardBorderColor}`,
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
                  bgcolor: colors.articleIconBackground,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArticleOutlined
                  sx={{
                    color: colors.articleIconColor,
                    fontSize: 25,
                  }}
                />
              </Box>

              <Typography
                variant="h5"
                sx={{
                  color: colors.articleHeadingColor,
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
                borderColor: colors.articleDividerColor,
                mb: 3,
              }}
            />

            {/* ARTICLE TEXT */}
            <Typography
              sx={{
                color: colors.articleTextColor,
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
                borderColor: colors.articleDividerColor,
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
                  color: colors.articleThankYouColor,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                Thank you for reading!
              </Typography>

              <Button
                endIcon={<ArrowUpward />}
                onClick={() =>
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }
                sx={{
                  color: colors.backToTopColor,
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: colors.backToTopHoverBackground,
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
                background: colors.bottomButtonBackground,
                color: colors.bottomButtonTextColor,
                px: 4,
                py: 1.4,
                borderRadius: 2.5,
                fontWeight: 800,
                fontSize: 14,
                textTransform: "none",
                boxShadow: colors.bottomButtonShadow,
                transition: "all 0.25s ease",
                "&:hover": {
                  background: colors.bottomButtonHoverBackground,
                  transform: "translateY(-3px)",
                  boxShadow: colors.bottomButtonHoverShadow,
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
