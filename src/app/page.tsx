import Image from "next/image";
import BannerSection from "./components/BannerSection";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <BannerSection />
    </div>
  );
}
