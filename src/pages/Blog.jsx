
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
import { getAllBlogs } from "../services/blogService";
import { IMAGE_BASE_URL } from "../services/api";

const PRIMARY = "#581C87";
const LIGHT_PURPLE = "#EDE9FE";
const SECONDARY = "#9333EA";
const PAGE_BG = "#FAF7FF";
const TEXT = "#6B6375";
const BORDER = "#E9D5FF";

const Blog = () => {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
            "linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 50%, #C084FC 100%)",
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
            bgcolor: "rgba(255,255,255,0.20)",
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
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                bgcolor: "rgba(255,255,255,0.65)",
                border: "1px solid rgba(255,255,255,0.8)",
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
                OUR BLOG
              </Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                color: PRIMARY,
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
                color: "#6B537D",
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
                bgcolor: SECONDARY,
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
                color: SECONDARY,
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
                color: PRIMARY,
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
                color: TEXT,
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
                  color: SECONDARY,
                }}
              />

              <Typography
                sx={{
                  color: TEXT,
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
                bgcolor: "#FFFFFF",
                border: `1px solid ${BORDER}`,
                borderRadius: 4,
              }}
            >
              <Typography
                sx={{
                  color: "#DC2626",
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
                bgcolor: "#FFFFFF",
                border: `1px solid ${BORDER}`,
                borderRadius: 4,
                textAlign: "center",
              }}
            >
              <ArticleOutlined
                sx={{
                  fontSize: 55,
                  color: "#C084FC",
                  mb: 2,
                }}
              />

              <Typography
                variant="h5"
                sx={{
                  color: PRIMARY,
                  fontWeight: 800,
                  mb: 1,
                }}
              >
                No Articles Available
              </Typography>

              <Typography
                sx={{
                  color: TEXT,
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
                    bgcolor: "#FFFFFF",
                    border: `1px solid ${BORDER}`,
                    borderRadius: 4,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-7px)",
                      borderColor: "#C084FC",
                      boxShadow:
                        "0 16px 35px rgba(88,28,135,0.12)",
                    },
                    "&:hover .blog-image": {
                      transform: "scale(1.07)",
                    },
                    "&:focus-visible": {
                      outline: `3px solid ${SECONDARY}`,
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
                      bgcolor: LIGHT_PURPLE,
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
                          bgcolor: "rgba(255,255,255,0.95)",
                          borderRadius: 20,
                          px: 2,
                          py: 0.7,
                          boxShadow:
                            "0 3px 12px rgba(0,0,0,0.08)",
                        }}
                      >
                        <Typography
                          sx={{
                            color: SECONDARY,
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
                          color: SECONDARY,
                          fontSize: 16,
                        }}
                      />

                      <Typography
                        sx={{
                          color: TEXT,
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
                        color: PRIMARY,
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
                        color: TEXT,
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
                        borderTop: `1px solid ${BORDER}`,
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
                            color: SECONDARY,
                            fontSize: 17,
                          }}
                        />

                        <Typography
                          sx={{
                            color: PRIMARY,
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
                          color: SECONDARY,
                          fontSize: 12,
                          fontWeight: 800,
                          textTransform: "none",
                          "&:hover": {
                            bgcolor: "transparent",
                            color: PRIMARY,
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
