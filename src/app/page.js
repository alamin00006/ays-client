import About from "@/components/About/About";
import Banner from "@/components/Banner/Banner";
import Footer from "@/components/Footer/Footer";
import Mission from "@/components/Mission/Mission";
import Navbar from "@/components/Navbar/Navbar";
import Vision from "@/components/Vision/Vision";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="custom-container">
        <Banner />
        <About />
        <Mission />
        <Vision />
      </div>

      <Footer />
    </>
  );
}
