import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
} from "@mui/material";

import getHeroService from "../../services/heroService.js";
import { Link } from "react-router-dom";


const HeroSection=()=>{
    const [hero, setHero] = useState([]);
    const [loadingHero, setLoadingHero] = useState(true);
    useEffect(() => {
   
     const fetchHero = async () => {
      try {
        const data = await getHeroService();

        setHero(data.herosection || data.data || []);
      } catch (error) {
        console.error("Error fetching HeroSection:", error);
      } finally {
        setLoadingHero(false);
      }
    };

    fetchHero();

  }, []);

    return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          backgroundColor: "#F5F3FF",
          py: { xs: 7, sm: 9, md: 11 },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              maxWidth: "100%",
               
            }}
          >
             {loadingHero && (
            <Typography
              sx={{
                textAlign: "center",
                color: "#6B21A8",
              }}
            >
              Loading Heroservices...
            </Typography>
          )}

          
          {!loadingHero && hero.length === 0 && (
            <Typography
              sx={{
                textAlign: "center",
                color: "#6B21A8",
              }}
            >
              No Heroservices available.
            </Typography>
          )}

           {!loadingHero && hero.length > 0 &&

            hero.map((item)=>(
              <Box key={item._id}>

               <Grid container spacing={5} >
                  <Grid 
                  size={{xs:12,md:6}}
                  sx={{
                    order: { xs: 2, md: 1 },
                    
                  }}
                  >
                    <Typography
                    variant="h1"
                    sx={{
                      color: "#581C87",
                      fontWeight: 700,
                      fontSize: {
                        xs: "2.2rem",
                        sm: "3rem",
                        md: "4rem",
                      },
                      lineHeight: 1.15,
                      fontFamily: "var(--heading)",
                    }}
                  >
                    {item.title}
                  </Typography>

                    <Typography
                      sx={{
                        color: "#6B21A8",
                        fontSize: {
                          xs: "1rem",
                          sm: "1.05rem",
                          md: "1.15rem",
                        },
                        mt:4,
                        lineHeight: 1.7,
                        fontFamily: "var(--sans)",
                      }}
                    >
                      {item.description}
                    </Typography>

                    <Box
                    sx={{
                      display: "flex",
                      justifyContent: { xs: "center", md: "flex-start" },
                    }}
                    >
                      <Button
                      component={Link}
                      to={item.buttonLink || "/"}
                      variant="contained"
                      sx={{
                      backgroundColor: "#A855F7",
                      color: "#fff",
                      px: 3,
                      py: 1.2,
                      borderRadius: 1,
                      boxShadow: "none",
                      mt:5,
                      "&:hover": {
                      backgroundColor: "#9333EA",
                      boxShadow: "none",
                      },
                      }}
                    >
                      {item.buttonText}
                    </Button>
                    </Box>
                  </Grid>

                  <Grid 
                  size={{
                    xs:12,
                    md:6
                    }}
                    sx={{
                      order: { xs: 1, md: 2 },
                    }}
                  >
      
                      <Box
                        component="img"
                        src={`http://localhost:5000/${item.heroImage.replace(
                          /\\/g,
                          "/"
                        )}`}
                        alt={item.title}
                        sx={{
                          width: "100%",
                           height: { xs: 300, sm: 400, md: 470 },
                          objectFit: "cover",
                          borderRadius: 3,
                          display: "block",
                        }}
                      />
                  
                  </Grid>
               </Grid>
              
              
              </Box>
             
            ))}

           
           
          </Box>
        </Container>
      </Box>

    </Box>
  );
      

};

export default HeroSection;
