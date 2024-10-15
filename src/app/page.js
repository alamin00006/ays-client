import About from "@/components/About/About";
import Banner from "@/components/Banner/Banner";
import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import OurDifferent from "@/components/OurDifferent/OurDifferent";
import Reviews from "@/components/Reviews/Reviews";

import ServiceOffering from "@/components/ServiceOffering/ServiceOffering";

export default function Home() {
  return (
    <>
      <Navbar />
      {/* <Banner /> */}
      <div className="custom-container">
        <About />
        <OurDifferent />
        <ServiceOffering />

        <Reviews />
      </div>

      <Footer />
    </>
  );
}
