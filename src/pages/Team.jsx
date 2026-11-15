import { useEffect, useState } from "react";

import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
   IconButton,
  CircularProgress,
} from "@mui/material";

import {
  Facebook,
  LinkedIn,
  Twitter,
  Instagram,
} from "@mui/icons-material";

import getTeam from "../services/teamService";

const Team=()=>{
    const[team,setTeam]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState("");

    useEffect(()=>{
        const fetchTeam=async()=>{
            try {
                const data=await getTeam();

                if(data.success){
                    setTeam(data.getteam);
                }
            } catch  {
                setError("Unable to load team members");
            }finally{
                setLoading(false);
            }
        };

        fetchTeam()
    },[])

    return(
        <Box
        sx={{
            background:"#FAF7FF",
            minHeight:"100vh",
        }}
        >
           {/* Hero Section */}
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
                           OUR TEAM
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
                           Meet Our Expert Team
                        </Typography>

                        <Typography
                        sx={{
                            color: "#6B6375",
                            maxWidth: "650px",
                            mx: "auto",
                            lineHeight: 1.8,
                            fontSize: { xs: "0.95rem", md: "1.05rem" },
                        }}
                        >
                            Meet the dedicated professionals behind our assignment
                            writing website. Our team works together to deliver
                            quality academic support and reliable service.
                        </Typography>
                </Container>
            </Box>

            {/* Team Members Section */}
             <Box 
             sx={{ 
                py: { xs: 6, md: 9 } 
             }}
             >
                <Container maxWidth="lg">
                    <Typography
                    sx={{
                        textAlign: "center",
                        color: "#9333EA",
                        fontWeight: 700,
                        letterSpacing: 2,
                        mb: 1,
                    }}
                    >
                       OUR PROFESSIONALS
                    </Typography>

                     <Typography
                    variant="h3"
                    sx={{
                        textAlign: "center",
                        color: "#581C87",
                        fontWeight: 800,
                        fontSize: { xs: "1.8rem", md: "2.5rem" },
                        mb: 2,
                    }}
                    >
                      The People Behind Our Success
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
                        Our dedicated team is committed to providing
                        quality academic support and excellent service.
                    </Typography>

                    {loading ?(
                      <Box 
                      sx={{ 
                        display: "flex", 
                        justifyContent: "center", 
                        py: 5 
                       }}
                      >
                        <CircularProgress sx={{ color: "#A855F7" }} />
                      </Box>
                    ):error ?(
                         <Typography 
                         sx={{ 
                            textAlign: "center", 
                            color: "error.main" 
                          }}
                         >
                              {error}
                         </Typography>
                    ):team.length===0 ? (
                         <Typography 
                         sx={{ 
                            textAlign: "center", 
                            color: "#6B6375" 
                         }}
                         >
                            No team members available.
                        </Typography>
                    ):(
                    <Grid container spacing={3}>
                    {team.map((member)=>(
                    <Grid key={member._id} 
                    size={{ 
                    xs: 12,
                        sm: 6, 
                        md: 4 
                    }}
                    >
                    <Card
                    sx={{
                        height: "100%",
                        borderRadius: 3,
                        overflow: "hidden",
                        backgroundColor: "#FFFFFF",
                        boxShadow: "0 4px 20px rgba(88, 28, 135, 0.08)",
                        transition: "0.3s",

                        "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: "0 12px 30px rgba(88, 28, 135, 0.16)",
                        },
                    }}
                    >
                            {/* Member Image */}
                            <CardMedia
                            component="img"
                            image={`http://localhost:5000/${member.image.replace(/\\/g, "/")}`}
                            alt={member.name}
                            sx={{
                                height: {
                                xs: 220,
                                sm: 240,
                                md: 260,
                                },
                                width: "100%",
                                objectFit: "cover",
                                transition: "transform 0.4s ease",
                                "&:hover": {
                                transform: "scale(1.06)",
                                },
                            }}
                            />
                            {/* Member Details */}
                            <CardContent sx={{ p: 3, textAlign: "center" }}>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        color: "#581C87",
                                        fontWeight: 700,
                                        mb: 0.5,
                                    }}
                                    >
                                    {member.name}
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#9333EA",
                                        fontWeight: 600,
                                        fontSize: "0.9rem",
                                        mb: 2,
                                    }}
                                    >
                                    {member.designation}
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#6B6375",
                                        fontSize: "0.9rem",
                                        lineHeight: 1.8,
                                    }}
                                    >
                                    {member.bio}
                                </Typography>

                                <Box
                                sx={{
                                    display: "grid",
                                    gridAutoFlow: "column",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: 1,
                                    mt: 2,

                                    "& .MuiIconButton-root": {
                                    color: "#A855F7",
                                    cursor: "pointer",
                                    transition: "all 0.3s ease",
                                    },

                                    "& .MuiIconButton-root:hover": {
                                    color: "#7E22CE",
                                    backgroundColor: "#F3E8FF",
                                    transform: "scale(1.2)",
                                    },

                                    "& svg": {
                                    width: "24px",
                                    height: "24px",
                                    display: "block",
                                    },
                                }}
                                >
                                {member.facebook && (
                                    <IconButton
                                    component="a"
                                    href={member.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    >
                                    <Facebook />
                                    </IconButton>
                                )}

                                {member.linkedin && (
                                    <IconButton
                                    component="a"
                                    href={member.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    >
                                    <LinkedIn />
                                    </IconButton>
                                )}

                                {member.twitter && (
                                    <IconButton
                                    component="a"
                                    href={member.twitter}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Twitter"
                                    >
                                    <Twitter />
                                    </IconButton>
                                )}

                                {member.instagram && (
                                    <IconButton
                                    component="a"
                                    href={member.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    >
                                    <Instagram />
                                    </IconButton>
                                )}
                                </Box>


                            </CardContent>

                    </Card>
                    </Grid>
                    ))}
                    </Grid>
                    )}
                </Container>

             </Box>
        </Box>
    )
};

export default Team;