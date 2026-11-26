
import {
  Box,
  Container,
  Typography,
  CircularProgress,
} from "@mui/material";

import { useEffect, useState } from "react";

import { getTermsCondition } from "../services/termsConditionService";


const TermsConditions = () => {
  const [termsCondition, setTermsCondition] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(()=>{
    const fetchTermsCondition=async()=>{
        try {
            setLoading(true);
            setError("");

            const response=await getTermsCondition();

            if(response.success){
                setTermsCondition(response.termsCondition);
            }else{
                setError("Terms & Conditions data not found");
            }
        } catch (error) {
            setError(
                error.response?.data?.message||
                "Failed to load Terms & Conditions"
            );
        }finally{
            setLoading(false);
        }
    };

    fetchTermsCondition();
  },[]);

return (
<Box>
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
        color: "#6B21A8",
        fontWeight: 700,
        fontSize: "0.9rem",
        mb: 2,
        letterSpacing: 1,
        }}
    >
        OUR TERMS & CONDITIONS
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
        Terms & Conditions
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
        Please read our terms and conditions carefully to
        understand the rules and guidelines for using our
        assignment writing services.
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
      sx={{
        color: "#A855F7",
      }}
    />

    <Typography
      sx={{
        color: "#6B6375",
      }}
    >
      Loading Terms & Conditions...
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

{/* Main Content */}
{!loading && !error && termsCondition && (
<Container maxWidth="lg">
    <Box
    sx={{
    py: { xs: 5, md: 8 },
    px: { xs: 2, md: 4 },
    }}
    >
    {/* Page Title */}
        <Typography
        variant="h4"
        sx={{
        color: "#581C87",
        fontWeight: 800,
        mb: 2,
        textAlign: "center",
        }}
        >
        {termsCondition.title}
        </Typography>

    {/* Introduction Content */}
        <Typography
        sx={{
        color: "#6B6375",
        textAlign:"center",
        lineHeight: 1.8,
        fontSize: "0.95rem",
        
        }}
        >
        {termsCondition.content}
        </Typography>

    

{/* Terms & Conditions Sections */}

    <Box
    sx={{
    display: "flex",
    flexDirection: "column",
    gap: 3,
    mt: 4,
    }}
    >

    {termsCondition.sections?.map((section, index) => (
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
        cursor:"pointer",
        transform: "translateY(-3px)",
        },
        }}
        >
        {/* Section Heading */}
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

        {/* Section Description */}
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
    {new Date(termsCondition.updatedAt).toLocaleDateString(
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

export default TermsConditions;
