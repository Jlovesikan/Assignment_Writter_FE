import { Avatar, Box, Button, Divider, Paper, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";
import { changePassword, getProfile, updateProfile } from "../../../../services/userService";

const PRIMARY = "#581C87";
const PAGE_BG = "#FAF7FF";

const Profile = () => {

  const [profile,setProfile]=useState(null);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [saving, setSaving] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");


  useEffect(()=>{
     const fetchProfile=async()=>{
        try {

          setLoading(true);
          setError("");

          const data=await getProfile();

          setProfile(data.user);
          setName(data.user.name || "");
          setContact(data.user.contact || "");
          
        } catch (error) {
            console.error("Profile fetch error:", error);

            setError(
              error.response?.data?.message ||
              "Unable to load profile details"
            );
          } finally {
            setLoading(false);
          }
        };

        fetchProfile();
  },[]);

  if(loading){
    return(
      <Box
      sx={{
        minHeight: "60vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      >
          <CircularProgress sx={{ color: PRIMARY }} />
      </Box>
    );
  }

  if(error){
    return(
    <Box sx={{ p: 4, textAlign: "center" }}>
      <Typography color="error">
        {error}
      </Typography>
    </Box>
    );
  }

   const handleSubmit=async()=>{
    try {
      setSaving(true);
      setError("");

      const data=await updateProfile({
        name,
        contact,
      });

      setProfile(data.user);
      setName(data.user.name || "");
      setContact(data.user.contact || "");


      setIsEditing(false);

      alert("Profile Updated Successfully");
     } catch (error) {
      console.error("Profile update error:", error);

      setError(
        error.response?.data?.message ||
        "Unable to update profile"
      );
    } finally {
      setSaving(false);
    }
  }

  const hanldeChangePasswrord=async()=>{
    try {
      if(!currentPassword||!newPassword){
        alert("Please Fill The All Password Field...!");
        return;
      };

      if(newPassword < 8){
        alert("New password must contain at least 8 characters");
        return;
      };

      if(newPassword !== confirmPassword){
         alert("New passwords do not match");
         return;
      };

      const data=await changePassword({
        currentPassword,
        newPassword,
      });

      alert(data.message);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      
    } catch (error) {

      console.error("Change Password Error:", error);

        alert(
            error.response?.data?.message ||
            "Unable to change password"
        );

    }
  };

  return (
    <Box
    sx={{
        minHeight:"100vh",
        bgcolor:PAGE_BG,
        p:{xs:2,md:4}
    }}
    >
        <Typography
        variant="h4"
        sx={{
            color:PRIMARY,
            mb:4,
            fontWeight:"bold"
        }}
      >
        My Profile
      </Typography>

      <Typography 
       sx={{
        color:"text.secondary", 
        mb:4
            
        }}
      >
        Manage your account information and password.
      </Typography>

      <Box
      sx={{
        display:"grid",
        gridTemplateColumns:{
          xs:"1fr",
          md:"280px 1fr"
        },
        gap:3,
      }}
      >
        {/* Left_Profile_Card */}
        <Paper
        elevation={0}
        sx={{
          p:3,
          borderRadius:3,
          textAlign: "center",
          height: "fit-content",
          border: "1px solid #F0E7FA",
        }}
        >
          <Avatar
          sx={{
            width: 90,
            height: 90,
            mx: "auto",
            mb: 2,
            bgcolor: PRIMARY,
            fontSize: 32,
            fontWeight: "bold",
          }}
          >
             {profile?.name?.charAt(0).toUpperCase() || "U"}
          </Avatar>

           
          <Typography variant="h6" fontWeight="bold">
            {profile?.name || "User Name"}
          </Typography>

          <Typography
            sx={{color:"text.secondary"}}
            variant="body2"
            mb={2}
          >
            {profile?.email ||"user@example.com"}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography
            sx={{color:PRIMARY}}
            fontWeight="medium"
            variant="body2"
          >
            Customer Account
          </Typography>
        </Paper>

        {/* Right_Side*/}
        <Paper
         elevation={0}
          sx={{
            p: 3,
            borderRadius: 3,
            border: "1px solid #F0E7FA",
          }}
        >

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              color={PRIMARY}
            >
              Personal Information
            </Typography>

           
            {isEditing ? (
              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  variant="outlined"
                  onClick={() => {
                    setName(profile?.name || "");
                    setContact(profile?.contact || "");
                    setIsEditing(false);
                  }}
                  sx={{
                    color: PRIMARY,
                    borderColor: "#D8B4FE",
                    textTransform: "none",
                  }}
                >
                  Cancel
                </Button>

                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={saving}
                  sx={{
                    bgcolor: "#A855F7",
                    textTransform: "none",
                  }}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </Box>
            ) : (
              <Button
                variant="outlined"
                onClick={() => setIsEditing(true)}
                sx={{
                  color: PRIMARY,
                  borderColor: "#D8B4FE",
                  textTransform: "none",
                }}
              >
                Edit Profile
              </Button>
            )}

          </Box>

           <Divider sx={{ mb: 3 }} />

          <Box>
              <Typography
              variant="body2" 
              sx={{
              color:"text.secondary",
              }}
              mb={1}
              >
                 Full Name
              </Typography>

              {isEditing ? ( 
              <TextField
              fullWidth
              size="small"
              value={name}
              onChange={(e) => setName(e.target.value)}
              />
              ):(<Typography fontWeight="medium">
              {profile?.name || "N/A"}
              </Typography>
              )}
          </Box>

          <Box>
          <Typography
          variant="body2" 
          sx={{
          color:"text.secondary",
          }}
          mb={1}
          >
             Email Address
          </Typography>
          <Typography fontWeight="medium">
            {profile?.email || "N/A"}
          </Typography>
          </Box>

          <Box>
          <Typography
          variant="body2" 
          sx={{
          color:"text.secondary",
          }}
          mb={1}
          >
          Contact Number
          </Typography>
          {isEditing ? ( 
          <TextField
          fullWidth
          size="small"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          />
          ):(<Typography fontWeight="medium">
          {profile?.contact || "N/A"}
          </Typography>
          )}

          </Box>

          <Box>
            <Typography
            variant="body2" 
            sx={{
            color:"text.secondary",
            }}
            mb={1}
            >
              Account Type
            </Typography>
          <Typography fontWeight="medium">
             {profile?.role || "Student"}
          </Typography>

          </Box>

           {/* Change Password Card */}
          <Paper
          elevation={0}
          sx={{
          p: 3,
          mt: 3,
          borderRadius: 3,
          border: "1px solid #F0E7FA",
          }}
          >
          <Typography
          variant="h6"
          fontWeight="bold"
          color={PRIMARY}
          mb={1}
          >
          Change Password
          </Typography>

          <Typography
          variant="body2"
          color="text.secondary"
          mb={3}
          >
          Update your password to keep your account secure.
          </Typography>

          <Divider sx={{ mb: 3 }} />

         <Divider sx={{ my: 2 }} />

            <Box 
            sx={{ display: "flex", 
            flexDirection: "column", 
            gap: 2 
            }}
            >

                <TextField
                    fullWidth
                    size="small"
                    label="Current Password"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                />

                <TextField
                    fullWidth
                    size="small"
                    label="New Password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />

                <TextField
                    fullWidth
                    size="small"
                    label="Confirm New Password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <Button
                    variant="contained"
                    onClick={hanldeChangePasswrord}
                    sx={{
                        bgcolor: "#A855F7",
                        textTransform: "none",
                        alignSelf: "flex-start",
                        "&:hover": {
                            bgcolor: "#9333EA"
                        }
                    }}
                >
                    Change Password
                </Button>

            </Box>
          </Paper>
        </Paper>

        

      </Box>

    </Box>
  )
}

export default Profile
