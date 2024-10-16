import Image from "next/image";

const About = () => {
  return (
    // <section id="about">
    //   <div className=" mt-2">
    //     <Image
    //       width={1000}
    //       height={70}
    //       className=" w-full h-full object-contain"
    //       src={"/images/Untitled-1.jpg"}
    //       alt="Different Image"
    //     />
    //   </div>
    // </section>
    <section
      id="about"
      className="md:p-20 sm:p-5 bg-[#202f5e] bg-cover bg-center mt-[165px]"
      style={{ backgroundImage: "url('/images/background.png')" }}
    >
      <div className="text-center px-4 bg-[#202f5e] rounded-lg py-10">
        <div className="flex items-center justify-center mb-5">
          <div className="sm:w-[100px] md:w-[130px] md:h-[30px] sm:h-[30px] mt-[-100px]">
            <Image
              width={200}
              height={70}
              className="w-full object-contain"
              src="/images/logo.png"
              alt="Header Logo"
            />
          </div>
          <h2 className="text-3xl uppercase md:text-4xl font-bold mb-6 text-white flex items-center justify-center">
            About AIF
          </h2>
        </div>
        <div className="md:px-10 sm:px-5 md:text-xl sm:text-base">
          <p className="text-white text-justify ">
            With a view to setting a new benchmark in the Facilities Management
            Service industry, At Your Service Limited (AIF) was founded by
            StarkTree Group. With a workforce which will go beyond the need of
            the clients, this facilities management company is eyeing to
            redefine service standards in this sector. Services rendered by AIF
            are tailored as per requirements of the clients. We take pride in
            providing efficient and top-notch services by offering the best
            value for our clients money.
          </p>

          {/* Mission Section */}

          {/* Vision Section */}
        </div>
      </div>
    </section>
  );
};

export default About;
