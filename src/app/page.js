import About from "@/components/About/About";
import Banner from "@/components/Banner/Banner";

import OurDifferent from "@/components/OurDifferent/OurDifferent";
import Reviews from "@/components/Reviews/Reviews";

import ServiceOffering from "@/components/ServiceOffering/ServiceOffering";

export default function Home() {
  return (
    <>
      {/* <Banner /> */}
      <div className="custom-container">
        <About />
        <OurDifferent />
        <ServiceOffering />

        <Reviews />
      </div>
    </>
  );
}
