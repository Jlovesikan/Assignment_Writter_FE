import { 
Box, 
Button, 
Container, 
Paper, 
TextField, 
Typography, 
Link as MuiLink,
MenuItem, 
Alert, 
InputAdornment, 
IconButton,} from "@mui/material";
import { Link } from "react-router-dom";
import { useState } from "react";
import getRegister from "../../services/authService";
import { useNavigate } from "react-router-dom";

import { Visibility, VisibilityOff } from "@mui/icons-material";

const Register=()=>{
    const navigate=useNavigate();

    const[formData,setFormData]=useState({
        name:"",
        email:"",
        password:"",
        contact:"",
        role:"student",
    });

    const [showPassword,setShowPassword]=useState(false);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState("");
    const[success,setSuccess]=useState("");

    const handleChange=(event)=>{
      const {name,value}=event.target;

      setFormData((prev)=>({
        ...prev,
        [name]:value,
      }))

    }

    const handleSubmit=async(event)=>{
        event.preventDefault();
        setError("");
        setSuccess("");

        if (formData.password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        try {
            setLoading(true);

            const data= await getRegister(formData);

            if (!data.activationToken) {
            setError(data.message || "Unable to start OTP verification.");
            return;
            }

            setSuccess(data.message||"Registration successful! Please verify your email...");

            navigate("/verify-otp", {
            state: { 
                email: formData.email,
                activationToken: data.activationToken,
             },
            });

         } catch (error) {
             setError(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Registration failed. Please try again."
            );
         }finally{
            setLoading(false);
         }
        };

    return(
        <Box 
        component="section"
        sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        py: { xs: 4, md: 7 },
        px: 2,
        bgcolor: "#FAF7FF",
        }}
        >
            <Container maxWidth="sm">
                <Paper
                elevation={0}
                sx={{
                    p: { xs: 3, sm: 5 },
                    borderRadius: 3,
                    border: "1px solid #E9D5FF",
                    boxShadow: "0 12px 35px rgba(88, 28, 135, 0.08)",
                }}
                >
                    <Box 
                    mb={4}
                    sx={{
                        textAlign:"center",
                    }}
                    >
                        <Typography
                        component="h1"
                        sx={{
                            fontWeight: 800,
                            color: "#581C87",
                            fontSize: { xs: "1.8rem", sm: "2.2rem" },
                            mb: 1,
                        }}
                        >
                            Create Account
                        </Typography>

                        <Typography 
                        sx={{
                            color:"text.secondary",
                            mb:2,
                        }}
                        >
                           Join us and get started with your assignments.
                        </Typography>
                    </Box>

                     {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                        </Alert>
                    )}

                    {success && (
                        <Alert severity="success" sx={{ mb: 2 }}>
                        {success}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit}>

                        <TextField
                        fullWidth
                        required
                        label="Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                        sx={{ 
                        mb: 2.5,
                         "& .MuiFormLabel-asterisk": {
                        display: "none",
                        }, 
                        }}
                        />

                         <TextField
                        fullWidth
                        required
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        sx={{ 
                        mb: 2.5,
                         "& .MuiFormLabel-asterisk": {
                        display: "none",
                        }, 
                        }}
                        />

                        <TextField
                        fullWidth
                        required
                        label="Contact Number"
                        name="contact"
                        type="tel"
                        value={formData.contact}
                        onChange={handleChange}
                        autoComplete="tel"
                        sx={{ 
                        mb: 2.5,
                         "& .MuiFormLabel-asterisk": {
                        display: "none",
                        }, 
                        }}
                        />

                         <TextField
                        fullWidth
                        required
                        label="Password"
                        name="password"
                        type={showPassword? "text":"password"}
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="new-password"
                        sx={{ 
                        mb: 2.5,
                         "& .MuiFormLabel-asterisk": {
                        display: "none",
                        }, 
                        }}
                        slotProps={{
                            htmlInput: {
                            minLength: 6,
                            },
                            input: {
                            endAdornment: (
                                <InputAdornment position="end">
                                <IconButton
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    edge="end"
                                >
                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                                </InputAdornment>
                            ),
                            },
                        }}
                        />

                         <TextField
                        fullWidth
                        required
                        select
                        label="Register As"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        sx={{ 
                        mb: 2.5,
                         "& .MuiFormLabel-asterisk": {
                        display: "none",
                        }, 
                        }}
                        >
                        <MenuItem value="student">Student</MenuItem>
                        <MenuItem value="writer">Writer</MenuItem>

                        </TextField>

                        <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{
                            py: 1.4,
                            bgcolor: "#A855F7",
                            color: "#FFFFFF",
                            fontWeight: 700,
                            fontSize: "1rem",
                            textTransform: "none",
                            borderRadius: 2,
                            boxShadow: "none",
                            "&:hover": {
                            bgcolor: "#9333EA",
                            boxShadow: "none",
                            },
                        }}
                        >
                        {loading ? "Creating Account..." : "Create Account"}
                        
                        </Button>

                        <Typography
                        sx={{ 
                            mt: 3, 
                            color: "text.secondary",
                            textAlign:"center",
                         }}
                        >
                        Already have an account?{" "}
                            <MuiLink
                                component={Link}
                                to="/login"
                                underline="hover"
                                sx={{ color: "#7E22CE", fontWeight: 700 }}
                            >
                                Login
                            </MuiLink>
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </Box>
    )

};

export default Register;