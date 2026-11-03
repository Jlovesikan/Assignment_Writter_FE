import HeroSection from "../components/Home/HeroSection";
import ServicesSection from "../components/Home/ServicesSection";
import TestimonialsSection from "../components/Home/TestimonialsSection";
import FAQ from "../components/Home/Faq"
import CTA from "../components/Home/CTA";


const Home = () => {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <TestimonialsSection />
      <FAQ/>
      <CTA/>
    </>
  );
};

export default Home;