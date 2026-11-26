import { Box, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllBlogs } from "../services/blogService";
import { IMAGE_BASE_URL } from "../services/api";


const Blog=()=>{
    const navigate = useNavigate();

    const[blogs,setBlogs]=useState([]);
    const[loading,setLoading]=useState(true);

    useEffect(()=>{
        const fetchBlogs=async()=>{
            try {
                const response=await getAllBlogs();
                if(response.success){
                    setBlogs(response.getallblogs);
                }
            } catch (error) {
              console.log("Blog Fetch Error:", error);
            } finally {
            setLoading(false);
            }
        };
        fetchBlogs();
    },[])
    return(
        <Box
         sx={{
            minHeight:"100vh",
            backgroundColor: "#FAF7FF",
         }}
        >
             {/*hero Section*/}
            <Box
            sx={{
                 background:"linear-gradient(135deg, #E9D5FF, #C084FC)",
                  py: { xs: 7, md: 10 },
                   textAlign: "center",
            }}
            >
                <Container maxWidth="lg">
                <Typography
                 sx={{
                    color: "#9333EA",
                    fontWeight: 700,
                    letterSpacing: 2,
                    mb: 2,
                   
                 }}
                >
                     OUR BLOG
                </Typography>
                    
                <Typography
                 sx={{
                  color: "#581C87",
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "3.2rem" },
                mb: 2,
                 }}
                >
                     Latest Articles & Insights
                </Typography>

                <Typography
                 sx={{
                    textAlign: "center",
                    color: "#6B6375",
                    maxWidth: "650px",
                    mx: "auto",
                    mb: 5,
                    lineHeight: 1.8,
                 }}
                >
                    Explore useful articles, academic tips and insights
                    to improve your learning and writing journey.
                </Typography>
                </Container>

            </Box>
            {/*Bolg Section*/}
            <Box
            sx={{
                 py: { xs: 6, md: 9 } 
            }}
            >

                <Container maxWidth="lg">
               

                {loading ? (
                    <Typography
                        sx={{
                        textAlign: "center",
                        color: "#6B21A8",
                        mt: 5
                        }}
                    >
                        Loading blogs...
                    </Typography>
                ):(
                    <Box
                     sx={{
                        display:"grid",
                        gridTemplateColumns:{
                            xs:"1fr",
                            sm:"repeat(2,1fr)",
                            md:"repeat(3,1fr)"
                        },
                        gap:3,
                        
                     }}
                    >
                        {blogs.map((blog)=>(
                            <Box
                             key={blog._id}
                             onClick={() => {
                                navigate(`/blog/${blog.slug}`);
                            }}
                             sx={{
                                backgroundColor: "#FFFFFF",
                                borderRadius: 3,
                                overflow:"hidden",
                                border: "1px solid #E9D5FF",
                                transition: "0.3s",
                                display: "flex",
                                flexDirection: "column",
                                height: "100%",
                                "&:hover":{
                                    transform:"translateY(-6px)",
                                    boxShadow:"0 10px 25px rgba(88,28,135,0.18)",
                                    cursor:"pointer",
                                }
                             }}         
                            >
                                <Box
                                sx={{
                                    width: "100%",
                                    height: 220,
                                    overflow: "hidden",
                                }}
                                >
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
                                    height: "100%",
                                    objectFit: "cover",
                                    display: "block",
                                    }}
                                />
                                </Box>
                               <Box
                                sx={{
                                    p: 3,
                                    display:"flex",
                                    flexDirection:"column",
                                    flex: 1,
                                }}
                                >
                                <Typography
                                    sx={{
                                    color: "#A855F7",
                                    fontWeight: 700,
                                    mb: 1
                                    }}
                                >
                                    {blog.category}
                                </Typography>

                                <Typography
                                    variant="h6"
                                    sx={{
                                    color: "#581C87",
                                    fontWeight: 700,
                                    mb: 1
                                    }}
                                >
                                    {blog.title}
                                </Typography>

                                <Typography
                                    sx={{
                                    color: "#6B6375",
                                    fontSize: 14,
                                    lineHeight: 1.8
                                    }}
                                >
                                    {blog.description}
                                </Typography>

                                <Box
                                 sx={{
                                    display:"flex",
                                    justifyContent:"space-between",
                                    alignItems:"center",
                                    pt:2,
                                    mt:"auto",
                                 }}
                                >
                                    <Typography
                                    sx={{
                                    color: "#581C87",
                                    fontSize: 12,
                                    fontWeight: 500
                                    }}
                                    >
                                        By:{blog.author||"Admin"}
                                    </Typography>

                                    <Typography
                                     sx={{
                                    color: "#6B6375",
                                    fontSize: 12
                                    }}
                                    >
                                        {new Date(blog.createdAt).toLocaleDateString("en-GB")}
                                    </Typography>
                                </Box>

                                </Box>

                                

                            </Box>
                        ))}
                        
                    </Box>
                )}
            </Container>

            </Box>
            
        </Box>

    )
}

export default Blog;