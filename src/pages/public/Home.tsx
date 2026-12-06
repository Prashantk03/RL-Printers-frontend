import Hero from "../../components/public/home/Hero";
import ServicesPreview from "../../components/public/home/ServicesPreview";
import WhyChooseUs from "../../components/public/home/WhyChooseUS";
import FeaturedWork from "../../components/public/home/FeaturedWork";
import Testimonials from "../../components/public/home/Testimonials";
import CTASection from "../../components/public/home/CTASection";

const Home = () => {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <FeaturedWork />
      <Testimonials />
      <CTASection />
    </>
  );
};

export default Home;