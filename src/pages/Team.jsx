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
Skeleton,
Button,
Dialog,
DialogTitle,
DialogContent,
DialogActions,
Avatar,
Fade,
} from "@mui/material";

import {
  Facebook,
  LinkedIn,
  Twitter,
  Instagram,
} from "@mui/icons-material";

import getTeam from "../services/teamService";
import { IMAGE_BASE_URL } from "../services/api";

const Team=()=>{
    const[team,setTeam]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState("");

    const [selectedMember, setSelectedMember] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);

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
                            textAlign: "center",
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

                    
                      
                    {loading ? (
                    <Grid container spacing={3}>
                        {[1, 2, 3].map((item) => (
                        <Grid key={item} size={{ xs: 12, sm: 6, md: 4 }}>
                            <Card
                            sx={{
                                borderRadius: 3,
                                overflow: "hidden",
                                backgroundColor: "#FFFFFF",
                            }}
                            >
                            <Skeleton
                                variant="rectangular"
                                height={260}
                                animation="wave"
                            />

                            <CardContent sx={{ p: 3, textAlign: "center" }}>
                                <Skeleton
                                variant="text"
                                width="60%"
                                height={32}
                                sx={{ mx: "auto", mb: 1 }}
                                />

                                <Skeleton
                                variant="text"
                                width="45%"
                                height={24}
                                sx={{ mx: "auto", mb: 2 }}
                                />

                                <Skeleton
                                variant="text"
                                width="90%"
                                height={22}
                                sx={{ mx: "auto" }}
                                />

                                <Skeleton
                                variant="text"
                                width="75%"
                                height={22}
                                sx={{ mx: "auto" }}
                                />
                            </CardContent>
                            </Card>
                        </Grid>
                        ))}
                    </Grid>
                    // ) : error ? (
                    //   // Existing error section
                    // ) : team.length === 0 ? (
                    //   // Existing empty section
                    // ) : (
                    //   // Existing team cards section
                    // )}

                    ):error ?(
                    <Box
                        sx={{
                        textAlign: "center",
                        py: 5,
                        }}
                    >
                        <Typography
                        sx={{
                            color: "#581C87",
                            fontWeight: 700,
                            fontSize: "1.1rem",
                            mb: 1,
                        }}
                        >
                        Oops! Something went wrong.
                        </Typography>

                        <Typography sx={{ color: "#6B6375", mb: 2 }}>
                        {error}
                        </Typography>

                        <Button
                        variant="contained"
                        onClick={() => window.location.reload()}
                        sx={{
                            backgroundColor: "#A855F7",
                            "&:hover": {
                            backgroundColor: "#9333EA",
                            },
                        }}
                        >
                        Try Again
                        </Button>
                    </Box>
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
                     onClick={() => {
                    setSelectedMember(member);
                    setOpenDialog(true);
                    }}
                    sx={{
                        height: "100%",
                        borderRadius: 3,
                        overflow: "hidden",
                        backgroundColor: "#FFFFFF",
                        boxShadow: "0 4px 20px rgba(88, 28, 135, 0.08)",
                        transition: "0.3s",
                        display: "flex",
                        flexDirection: "column",

                        "&:hover": {
                        cursor: "pointer",
                        transform: "translateY(-8px)",
                        boxShadow: "0 12px 30px rgba(88, 28, 135, 0.16)",
                        },
                        "&:active": {
                        transform: "scale(0.98)",
                        },
                    }}
                    >
                            {/* Member Image */}
                            <CardMedia
                            component="img"
                            image={`${IMAGE_BASE_URL}/${member.image.replace(/\\/g, "/")}`}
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
                           <CardContent
                            sx={{
                                p: 3,
                                textAlign: "center",
                                flexGrow: 1,
                                display: "flex",
                                flexDirection: "column",
                            }}
                            > 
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
                                        flexGrow: 1,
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
                                    mt: "auto",
                                    pt: 2,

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

                   <Dialog
                    open={openDialog}
                    onClose={() => setOpenDialog(false)}
                    maxWidth="sm"
                    fullWidth
                    slots={{
                    transition: Fade,
                    }}
                    slotProps={{
                        paper: {
                        sx: {
                            borderRadius: 4,
                            backgroundColor: "#FAF7FF",
                            boxShadow: "0 15px 40px rgba(88, 28, 135, 0.18)",
                        },
                        },
                    }}
                    >
                    <DialogTitle
                    sx={{
                        background: "linear-gradient(135deg, #E9D5FF, #C084FC)",
                        color: "#581C87",
                        fontWeight: 700,
                        textAlign: "center",
                        py: 2.5,
                    }}
                    >
                    Team Member Details
                    </DialogTitle>

                    <DialogContent>
                        {selectedMember && (
                        <>
                            <Avatar
                            src={
                                selectedMember.image
                                ? `${IMAGE_BASE_URL}/${selectedMember.image.replace(/\\/g, "/")}`
                                : ""
                            }
                            alt={selectedMember.name}
                            sx={{
                                width: 120,
                                height: 120,
                                mx: "auto",
                                my: 2,
                                border: "4px solid #E9D5FF",
                                boxShadow: "0 5px 15px rgba(88, 28, 135, 0.15)",
                                 transition: "transform 0.4s ease",
                                "&:hover": {
                                transform: "scale(1.06)",
                                },
                            }}
                            />
                            <Typography variant="h5" sx={{color:"#581C87",textAlign:"center"}}>
                            {selectedMember.name}
                            </Typography>

                            <Typography sx={{color:"#9333EA",textAlign:"center"}}>
                            {selectedMember.designation}
                            </Typography>

                            <Typography sx={{ mt: 2,color:"text.secondary",textAlign:"center" }}>
                            {selectedMember.bio}
                            </Typography>

                            <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: 2,
                                mt: 3,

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
                            {selectedMember.facebook && (
                                <IconButton
                                component="a"
                                href={selectedMember.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                
                                >
                                <Facebook />
                                </IconButton>
                            )}

                            {selectedMember.linkedin && (
                                <IconButton
                                component="a"
                                href={selectedMember.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                               
                                >
                                <LinkedIn />
                                </IconButton>
                            )}

                            {selectedMember.twitter && (
                                <IconButton
                                component="a"
                                href={selectedMember.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                               
                                >
                                <Twitter />
                                </IconButton>
                            )}

                            {selectedMember.instagram && (
                                <IconButton
                                component="a"
                                href={selectedMember.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                               
                                >
                                <Instagram />
                                </IconButton>
                            )}
                            </Box>
                        </>
                        )}
                    </DialogContent>

                    <DialogActions>
                        <Button 
                        onClick={() => setOpenDialog(false)}
                        sx={{
                            color:"#581C87",
                            "&:hover":{
                               background:"#E9D5FF"
                            }
                        }}
                        >
                        Close
                        </Button>
                    </DialogActions>
                    </Dialog>
                    
                </Container>

             </Box>
        </Box>
    )
};

export default Team;