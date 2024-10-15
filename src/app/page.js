import About from "@/components/About/About";
import Banner from "@/components/Banner/Banner";
import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import OurDifferent from "@/components/OurDifferent/OurDifferent";
import Reviews from "@/components/Reviews/Reviews";
import CivilService from "@/components/ServiceOffering/CivilService";
import ElectroMechanicalService from "@/components/ServiceOffering/ElectroMechanicalService";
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
        <ElectroMechanicalService />
        <CivilService />
        <Reviews />
      </div>

      <Footer />
    </>
  );
}
