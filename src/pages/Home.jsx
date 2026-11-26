import HeroSection from "../components/Home/HeroSection";
import ServicesSection from "../components/Home/ServicesSection";
import TestimonialsSection from "../components/Home/TestimonialsSection";
import FAQ from "../components/Home/Faq"
import CTA from "../components/Home/CTA";
import Contact from "../components/Home/Contact";


const Home = () => {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <TestimonialsSection />
      <FAQ/>
      <CTA/>
      <Contact/>
    </>
  );
};

export default Home;