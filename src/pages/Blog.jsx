
import { useEffect, useState } from "react";

import {
  Box,
  Container,
  Typography,
  CircularProgress,
  Button,
  Stack,
} from "@mui/material";

import {
  AutoAwesome,
  ArrowForward,
  ArticleOutlined,
  CalendarMonth,
  Person,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import {
  getAllBlogs,
  getBlogSection,
} from "../services/blogService";

import { IMAGE_BASE_URL } from "../services/api";

// DEFAULT COLORS
// These are the original colors from your existing Blog.jsx.

const DEFAULT_BLOG_COLORS = {
  pageBackground: "#FAF7FF",

  heroBackground:
    "linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 50%, #C084FC 100%)",

  heroDecorCircleOne: "rgba(255,255,255,0.20)",
  heroDecorCircleTwo: "rgba(147,51,234,0.10)",

  heroBadgeBackground: "rgba(255,255,255,0.65)",
  heroBadgeBorder: "rgba(255,255,255,0.8)",

  heroIconColor: "#9333EA",
  heroLabelColor: "#581C87",
  heroTitleColor: "#581C87",
  heroDescriptionColor: "#6B537D",
  heroAccentColor: "#9333EA",

  sectionBackground: "#FAF7FF",
  sectionLabelColor: "#9333EA",
  sectionHeadingColor: "#581C87",
  sectionDescriptionColor: "#6B6375",

  loaderColor: "#9333EA",
  loaderTextColor: "#6B6375",

  errorBackgroundColor: "#FFFFFF",
  errorBorderColor: "#E9D5FF",
  errorTextColor: "#DC2626",

  emptyBackgroundColor: "#FFFFFF",
  emptyBorderColor: "#E9D5FF",
  emptyIconColor: "#C084FC",
  emptyHeadingColor: "#581C87",
  emptyTextColor: "#6B6375",

  cardBackgroundColor: "#FFFFFF",
  cardBorderColor: "#E9D5FF",
  cardHoverBorderColor: "#C084FC",
  cardHoverShadow: "0 16px 35px rgba(88,28,135,0.12)",

  imageBackgroundColor: "#EDE9FE",

  categoryBadgeBackground: "rgba(255,255,255,0.95)",
  categoryTextColor: "#9333EA",

  dateIconColor: "#9333EA",
  dateTextColor: "#6B6375",

  cardTitleColor: "#581C87",
  cardDescriptionColor: "#6B6375",

  dividerColor: "#E9D5FF",
  authorIconColor: "#9333EA",
  authorTextColor: "#581C87",

  buttonTextColor: "#9333EA",
  buttonHoverColor: "#581C87",

  focusOutlineColor: "#9333EA",
};

const Blog = () => {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // BLOG SECTION COLORS
  const [colors, setColors] = useState(DEFAULT_BLOG_COLORS);

  // FETCH BLOGS
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await getAllBlogs();

        if (response.success) {
          setBlogs(response.getallblogs || []);
        } else {
          setBlogs([]);
        }
      } catch (err) {
        console.error("Blog Fetch Error:", err);
        setError("Unable to load articles. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // FETCH BLOG SECTION DESIGN SETTINGS
  useEffect(() => {
    const fetchBlogColors = async () => {
      try {
        const response = await getBlogSection();

        if (response.success && response.blogSection) {
          setColors({
            ...DEFAULT_BLOG_COLORS,
            ...response.blogSection,
          });
        }
      } catch (err) {
        console.error("Blog Section Settings Fetch Error:", err);

        // If settings fetch fails, original default colors remain.
        setColors(DEFAULT_BLOG_COLORS);
      }
    };

    fetchBlogColors();
  }, []);

  const getImageUrl = (image) => {
    if (!image) return "/placeholder-blog.jpg";

    return `${IMAGE_BASE_URL}/${image.replace(/\\/g, "/")}`;
  };

  const handleBlogClick = (slug) => {
    navigate(`/blog/${slug}`);
  };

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
          py: { xs: 8, md: 11 },
          px: 2,
        }}
      >
        {/* Decorative Circles */}
        <Box
          sx={{
            position: "absolute",
            width: 260,
            height: 260,
            borderRadius: "50%",
            bgcolor: colors.heroDecorCircleOne,
            top: -100,
            right: -60,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 180,
            height: 180,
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
                  color: colors.heroLabelColor,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 1.8,
                }}
              >
                OUR BLOG
              </Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                color: colors.heroTitleColor,
                fontWeight: 900,
                fontSize: {
                  xs: "2.2rem",
                  sm: "2.8rem",
                  md: "3.7rem",
                },
                lineHeight: 1.15,
              }}
            >
              Latest Articles & Insights
            </Typography>

            <Typography
              sx={{
                color: colors.heroDescriptionColor,
                maxWidth: 680,
                mx: "auto",
                lineHeight: 1.9,
                fontSize: {
                  xs: 14,
                  md: 16,
                },
              }}
            >
              Explore useful articles, academic tips and insights
              to improve your learning and writing journey.
            </Typography>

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

      {/* BLOG SECTION */}
      <Box
        sx={{
          py: { xs: 7, md: 10 },
          bgcolor: colors.sectionBackground,
        }}
      >
        <Container maxWidth="lg">
          {/* SECTION HEADING */}
          <Box
            sx={{
              textAlign: "center",
              mb: { xs: 4, md: 6 },
            }}
          >
            <Typography
              sx={{
                color: colors.sectionLabelColor,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: 2,
                mb: 1.5,
              }}
            >
              EXPLORE OUR CONTENT
            </Typography>

            <Typography
              variant="h3"
              sx={{
                color: colors.sectionHeadingColor,
                fontWeight: 800,
                fontSize: {
                  xs: 26,
                  md: 36,
                },
                mb: 1.5,
              }}
            >
              Discover Our Latest Posts
            </Typography>

            <Typography
              sx={{
                color: colors.sectionDescriptionColor,
                fontSize: 14,
                lineHeight: 1.8,
                maxWidth: 600,
                mx: "auto",
              }}
            >
              Stay informed with helpful resources, fresh ideas
              and practical academic guidance.
            </Typography>
          </Box>

          {/* LOADING */}
          {loading && (
            <Box
              sx={{
                minHeight: 300,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <CircularProgress
                size={38}
                sx={{
                  color: colors.loaderColor,
                }}
              />

              <Typography
                sx={{
                  color: colors.loaderTextColor,
                  fontSize: 14,
                }}
              >
                Loading articles...
              </Typography>
            </Box>
          )}

          {/* ERROR */}
          {!loading && error && (
            <Box
              sx={{
                py: 6,
                px: 3,
                textAlign: "center",
                bgcolor: colors.errorBackgroundColor,
                border: `1px solid ${colors.errorBorderColor}`,
                borderRadius: 4,
              }}
            >
              <Typography
                sx={{
                  color: colors.errorTextColor,
                  fontWeight: 600,
                }}
              >
                {error}
              </Typography>
            </Box>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && blogs.length === 0 && (
            <Box
              sx={{
                py: 8,
                px: 3,
                bgcolor: colors.emptyBackgroundColor,
                border: `1px solid ${colors.emptyBorderColor}`,
                borderRadius: 4,
                textAlign: "center",
              }}
            >
              <ArticleOutlined
                sx={{
                  fontSize: 55,
                  color: colors.emptyIconColor,
                  mb: 2,
                }}
              />

              <Typography
                variant="h5"
                sx={{
                  color: colors.emptyHeadingColor,
                  fontWeight: 800,
                  mb: 1,
                }}
              >
                No Articles Available
              </Typography>

              <Typography
                sx={{
                  color: colors.emptyTextColor,
                  fontSize: 14,
                }}
              >
                New articles will be published here soon.
              </Typography>
            </Box>
          )}

          {/* BLOG GRID */}
          {!loading && !error && blogs.length > 0 && (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gap: {
                  xs: 3,
                  md: 3.5,
                },
                alignItems: "stretch",
              }}
            >
              {blogs.map((blog) => (
                <Box
                  key={blog._id}
                  onClick={() => handleBlogClick(blog.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleBlogClick(blog.slug);
                    }
                  }}
                  sx={{
                    bgcolor: colors.cardBackgroundColor,
                    border: `1px solid ${colors.cardBorderColor}`,
                    borderRadius: 4,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-7px)",
                      borderColor: colors.cardHoverBorderColor,
                      boxShadow: colors.cardHoverShadow,
                    },
                    "&:hover .blog-image": {
                      transform: "scale(1.07)",
                    },
                    "&:focus-visible": {
                      outline: `3px solid ${colors.focusOutlineColor}`,
                      outlineOffset: 3,
                    },
                  }}
                >
                  {/* BLOG IMAGE */}
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      height: {
                        xs: 220,
                        md: 225,
                      },
                      overflow: "hidden",
                      bgcolor: colors.imageBackgroundColor,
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
                      className="blog-image"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        transition: "transform 0.5s ease",
                      }}
                    />

                    {/* CATEGORY BADGE */}
                    {blog.category && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: 15,
                          left: 15,
                          bgcolor: colors.categoryBadgeBackground,
                          borderRadius: 20,
                          px: 2,
                          py: 0.7,
                          boxShadow:
                            "0 3px 12px rgba(0,0,0,0.08)",
                        }}
                      >
                        <Typography
                          sx={{
                            color: colors.categoryTextColor,
                            fontSize: 11,
                            fontWeight: 800,
                          }}
                        >
                          {blog.category}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {/* BLOG CONTENT */}
                  <Box
                    sx={{
                      p: {
                        xs: 2.5,
                        md: 3,
                      },
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                    }}
                  >
                    {/* DATE */}
                    <Stack
                      direction="row"
                      spacing={0.8}
                      sx={{
                        alignItems: "center",
                        mb: 1.5,
                      }}
                    >
                      <CalendarMonth
                        sx={{
                          color: colors.dateIconColor,
                          fontSize: 16,
                        }}
                      />

                      <Typography
                        sx={{
                          color: colors.dateTextColor,
                          fontSize: 12,
                          fontWeight: 500,
                        }}
                      >
                        {blog.createdAt
                          ? new Date(blog.createdAt).toLocaleDateString(
                              "en-GB"
                            )
                          : "Recently published"}
                      </Typography>
                    </Stack>

                    {/* TITLE */}
                    <Typography
                      variant="h6"
                      sx={{
                        color: colors.cardTitleColor,
                        fontWeight: 800,
                        fontSize: 18,
                        lineHeight: 1.5,
                        mb: 1.5,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        minHeight: 54,
                      }}
                    >
                      {blog.title}
                    </Typography>

                    {/* DESCRIPTION */}
                    <Typography
                      sx={{
                        color: colors.cardDescriptionColor,
                        fontSize: 13.5,
                        lineHeight: 1.9,
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        mb: 2.5,
                      }}
                    >
                      {blog.description}
                    </Typography>

                    {/* FOOTER */}
                    <Box
                      sx={{
                        mt: "auto",
                        pt: 2,
                        borderTop: `1px solid ${colors.dividerColor}`,
                        display: "flex",
                        flexDirection: {
                          xs: "column",
                          sm: "row",
                        },
                        justifyContent: "space-between",
                        alignItems: {
                          xs: "flex-start",
                          sm: "center",
                        },
                        gap: 1.5,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={0.8}
                        sx={{
                          alignItems: "center",
                        }}
                      >
                        <Person
                          sx={{
                            color: colors.authorIconColor,
                            fontSize: 17,
                          }}
                        />

                        <Typography
                          sx={{
                            color: colors.authorTextColor,
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          {blog.author || "Admin"}
                        </Typography>
                      </Stack>

                      <Button
                        endIcon={
                          <ArrowForward
                            sx={{
                              fontSize: 16,
                            }}
                          />
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBlogClick(blog.slug);
                        }}
                        sx={{
                          p: 0,
                          minWidth: "auto",
                          color: colors.buttonTextColor,
                          fontSize: 12,
                          fontWeight: 800,
                          textTransform: "none",
                          "&:hover": {
                            bgcolor: "transparent",
                            color: colors.buttonHoverColor,
                            "& .MuiButton-endIcon": {
                              transform: "translateX(4px)",
                            },
                          },
                          "& .MuiButton-endIcon": {
                            transition: "transform 0.2s ease",
                          },
                        }}
                      >
                        Read Article
                      </Button>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Container>
      </Box>
    </Box>
  );
};

export default Blog;
