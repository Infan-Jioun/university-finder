import Image from "next/image";
import BannerSection from "./components/BannerSection";
import Navbar from "./components/Navbar";
import FinderSection from "./components/FinderSection";
import FeaturedSection from "./components/FeaturedSection";
import FeaturesSection from "./components/FeaturesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactFormSection from "./components/ContactFormSection";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <div>
      <Navbar />
      <BannerSection />
      <FinderSection />
      <FeaturesSection />
      <TestimonialsSection />
      <ContactFormSection />
      <Footer />
    </div>
  );
}
