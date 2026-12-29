import AboutSection from "../components/home/AboutSection";
import ConstructionProcess from "../components/home/ConstructionProcess";
import ContactSection from "../components/home/ContactSection";
import Expertise from "../components/home/Expertise";
import FAQ from "../components/home/FAQ";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Hero from "../components/home/Hero";
import Testimonials from "../components/home/Testimonials";
import WhyChooseUs from "../components/home/WhyChooseUs";

const Home = () => {
  return (
    <>
      <Hero />

      <AboutSection />
      <Expertise />
      <FeaturedProjects />
      <WhyChooseUs />
      <ConstructionProcess />
      <Testimonials />
      <FAQ />
      <ContactSection />
    </>
  );
};

export default Home;