
import { Box, Container, Typography, Button } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getBlogBySlug } from "../services/blogService";
import { IMAGE_BASE_URL } from "../services/api";

const BlogDetails = () => {

    const navigate = useNavigate();
    const { slug } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchBlogDetails = async () => {

            try {

                const response = await getBlogBySlug(slug);

                if (response.success) {
                    setBlog(response.getoneblog);
                }

            } catch (error) {

                console.log("Blog Details Fetch Error:", error);

            } finally {

                setLoading(false);

            }

        };

        fetchBlogDetails();

    }, [slug]);


    // Loading
    if (loading) {

        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#FAF7FF",
                }}
            >
                <Typography
                    sx={{
                        color: "#6B21A8",
                        fontWeight: 600,
                    }}
                >
                    Loading blog details...
                </Typography>
            </Box>
        );

    }


    // Blog Not Found
    if (!blog) {

        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#FAF7FF",
                }}
            >
                <Typography
                    sx={{
                        color: "#581C87",
                        fontWeight: 600,
                    }}
                >
                    Blog Not Found!
                </Typography>
            </Box>
        );

    }


    // Main Blog Details
    return (

        <Box
            sx={{
                minHeight: "100vh",
                backgroundColor: "#FAF7FF",
            }}
        >

            {/* Hero Section */}
            <Box
                sx={{
                    background: "linear-gradient(135deg, #E9D5FF, #C084FC)",
                    py: { xs: 8, md: 10 },
                    textAlign: "center",
                }}
            >
                <Container maxWidth="md">

                    <Typography
                        sx={{
                            color: "#9333EA",
                            fontWeight: 700,
                            letterSpacing: 2,
                            mb: 2,
                        }}
                    >
                        {blog.category}
                    </Typography>

                    <Typography
                        variant="h2"
                        sx={{
                            color: "#581C87",
                            fontWeight: 800,
                            fontSize: { xs: "2rem", md: "3.2rem" },
                            mb: 2,
                        }}
                    >
                        {blog.title}
                    </Typography>

                    <Typography
                        sx={{
                            color: "#6B6375",
                            lineHeight: 1.8,
                            fontSize: { xs: "0.95rem", md: "1.05rem" },
                        }}
                    >
                        {blog.description}
                    </Typography>

                </Container>
            </Box>


            {/* Blog Content Section */}
            <Box
                sx={{
                    py: { xs: 5, md: 7 },
                }}
            >
                <Container maxWidth="lg">

                    {/* Blog Featured Image */}
                    <Box
                        component="img"
                        src={
                            blog.image
                                ? `${IMAGE_BASE_URL}/${blog.image.replace(/\\/g, "/")}`
                                : "/placeholder-blog.jpg"
                        }
                        alt={blog.title}
                        sx={{
                            width: "100%",
                            height: { xs: 250, md: 450 },
                            objectFit: "cover",
                            borderRadius: 4,
                            display: "block",
                            mb: 4,
                        }}
                    />


                    {/* Author Information */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: 2,
                            p: 2,
                            backgroundColor: "#FFFFFF",
                            border: "1px solid #E9D5FF",
                            borderRadius: 3,
                        }}
                    >

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                            }}
                        >

                            <Box
                                component="img"
                                src={
                                   blog.image
                                    ? `${IMAGE_BASE_URL}/${blog.image.replace(/\\/g, "/")}`
                                    : "/placeholder-blog.jpg"
                                }
                                alt={blog.author || "Admin"}
                                sx={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: "50%",
                                    objectFit: "cover",
                                }}
                            />

                            <Box>

                                <Typography
                                    sx={{
                                        color: "#581C87",
                                        fontWeight: 700,
                                    }}
                                >
                                    {blog.author || "Admin"}
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#6B6375",
                                        fontSize: 13,
                                    }}
                                >
                                    Author
                                </Typography>

                            </Box>

                        </Box>

                        <Typography
                            sx={{
                                color: "#6B6375",
                                fontSize: 14,
                            }}
                        >
                            Published: {new Date(blog.createdAt).toLocaleDateString("en-GB")}
                        </Typography>

                    </Box>


                    {/* Article Content */}
                    <Box
                        sx={{
                            mt: 5,
                            p: { xs: 2, md: 4 },
                            backgroundColor: "#FFFFFF",
                            border: "1px solid #E9D5FF",
                            borderRadius: 3,
                        }}
                    >

                        <Typography
                            sx={{
                                color: "#581C87",
                                fontWeight: 800,
                                fontSize: { xs: "1.3rem", md: "1.7rem" },
                                mb: 3,
                            }}
                        >
                            Article Content
                        </Typography>

                        <Typography
                            sx={{
                                color: "#6B6375",
                                fontSize: { xs: 14, md: 16 },
                                lineHeight: 2,
                                whiteSpace: "pre-line",
                            }}
                        >
                            {blog.content}
                        </Typography>

                    </Box>


                    {/* Back to Blog Button */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            mt: 4,
                        }}
                    >

                        <Button
                            onClick={() => navigate("/blog")}
                            sx={{
                                backgroundColor: "#A855F7",
                                color: "#FFFFFF",
                                px: 4,
                                py: 1.3,
                                borderRadius: 2,
                                fontWeight: 700,
                                textTransform: "none",
                                "&:hover": {
                                    backgroundColor: "#9333EA",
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
