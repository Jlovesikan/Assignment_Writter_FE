import { Box, CircularProgress, Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { getPrivacyPolicy } from "../services/privacyPolicyService";

const PrivacyPolicy = () => {
  const [privacyPolicy, setPrivacyPolicy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(()=>{
    const fetchPrivacyPolicy=async()=>{
        try {
            setLoading(true);
            setError("");

            const response=await getPrivacyPolicy();

            if(response.success){
                setPrivacyPolicy(response.privacyPolicy)
            }else{
               setError("Privacy Policy data not found");
            }
        } catch (error) {
           setError(
            error.response?.data?.message ||
            "Failed to load Privacy Policy"
            );
        }finally{
            setLoading(false);
        }
    };

    fetchPrivacyPolicy();
  },[])
  
return (
    
<Box>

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
        color: "#6B21A8",
        fontWeight: 700,
        fontSize: "0.9rem",
        mb: 2,
        letterSpacing: 1,
      }}
    >
      YOUR PRIVACY MATTERS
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
      Privacy Policy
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
      Learn how we collect, use, and protect your personal
      information when you use our assignment writing services.
    </Typography>
  </Container>
</Box>


{/* Loading UI */}
{loading && (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      py: 8,
      gap: 2,
    }}
  >
    <CircularProgress
      size={45}
      sx={{ color: "#A855F7" }}
    />

    <Typography sx={{ color: "#6B6375" }}>
      Loading Privacy Policy...
    </Typography>
  </Box>
)}

{/* Error UI */}
{!loading && error && (
  <Container maxWidth="md">
    <Box
      sx={{
        textAlign: "center",
        py: 8,
      }}
    >
      <Typography
        sx={{
          color: "#DC2626",
          fontWeight: 600,
          fontSize: "1rem",
        }}
      >
        {error}
      </Typography>
    </Box>
  </Container>
)}


{/* Privacy Policy Content */}
{!loading && !error && privacyPolicy && (
  <Container maxWidth="lg">
    <Box
      sx={{
        py: { xs: 5, md: 8 },
        px: { xs: 2, md: 4 },

      }}
    >
      <Typography
        variant="h4"
        sx={{
          color: "#581C87",
          fontWeight: 800,
          mb: 2,
          textAlign: "center",
        }}
      >
        {privacyPolicy.title}
      </Typography>

      <Typography
        sx={{
          color: "#6B6375",
          textAlign: "center",
          mb: 5,
          lineHeight: 1.8,
        }}
      >
        Please read our privacy policy carefully to understand
        how we handle your information.
      </Typography>


     {/* Privacy Policy Sections */}
      <Box
        sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            mt: 4,
        }}
        >
        {privacyPolicy.sections?.map((section, index) => (
            <Box
            key={section._id || index}
            sx={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E9D5FF",
                borderRadius: 3,
                p: { xs: 2.5, md: 3.5 },
                transition: "all 0.3s ease",

                "&:hover": {
                borderColor: "#A855F7",
                transform: "translateY(-3px)",
                cursor:"pointer",
                },
            }}
            >
            <Typography
                variant="h6"
                sx={{
                color: "#581C87",
                fontWeight: 700,
                mb: 1.5,
                }}
            >
                {section.heading}
            </Typography>

            <Typography
                sx={{
                color: "#6B6375",
                fontSize: "0.95rem",
                lineHeight: 1.9,
                whiteSpace: "pre-line",
                }}
            >
                {section.description}
            </Typography>
            </Box>
        ))}
      </Box>

    {/* Last Updated Date */}
    <Box
    sx={{
        mt: 4,
        pt: 3,
        borderTop: "1px solid #E9D5FF",
        textAlign: "right",
    }}
    >
    <Typography
        sx={{
        color: "#6B6375",
        fontSize: "0.9rem",
        fontStyle: "italic",
        }}
    >
        Last Updated:{" "}
        {new Date(privacyPolicy.updatedAt).toLocaleDateString(
        "en-GB",
        {
            day: "numeric",
            month: "long",
            year: "numeric",
        }
        )}
    </Typography>
    </Box>


    </Box>
  </Container>
)}

</Box>


 );
};

export default PrivacyPolicy;
