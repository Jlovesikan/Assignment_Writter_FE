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
           background: "#F5F3FF",
          py: { xs: 5, sm: 9, md: 5 },
          px: { xs: 2, sm: 3, md: 5 },
        }}
      >
          <Container
          maxWidth="lg"
          sx={{
            background:
              "linear-gradient(145deg, #F5EDFF 0%, #E9D5FF 50%, #F8F3FF 100%)",
            py: { xs: 4, md: 6 },
            px: { xs: 2, sm: 3, md: 5 },

            borderRadius: { xs: 3, md: 5 },

            border: "1px solid rgba(168, 85, 247, 0.18)",

            boxShadow: `
              0 20px 50px rgba(88, 28, 135, 0.10),
              0 6px 18px rgba(168, 85, 247, 0.08),
              inset 0 1px 0 rgba(255, 255, 255, 0.7)
            `,

            position: "relative",
            overflow: "hidden",

            "&::before": {
              content: '""',
              position: "absolute",
              top: -80,
              right: -60,
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.25)",
              filter: "blur(2px)",
              pointerEvents: "none",
            },

            transition: "all 0.3s ease",
          }}
        >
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
                      color: "#3B0764",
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
                        color: "#9333EA",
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
                      to={item.buttonLink || "/dashboard"}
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
                         display: {
                          xs: "none",
                          md: "block",
                        },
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
