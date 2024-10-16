import Image from "next/image";

const About = () => {
  return (
    <>
      <section
        id="about"
        className=" bg-[#202f5e] "
        // style={{ backgroundImage: "url('/images/background.png')" }}
      >
        <div className="bg-[#202f5e] rounded-lg py-10 ">
          <h2 className="text-3xl text-center uppercase md:text-4xl font-bold sm:mb-0 md:mb-6 text-white">
            About AIF
          </h2>
          {/* Flex container for two columns */}
          <div className="flex sm:flex-col-reverse md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-5">
            {/* Image Column */}
            <div className="md:ps-10 md:px-0 sm:px-10 sm:w-[100%]  md:w-[50%] md:mt-0 sm:mt-5 flex justify-center">
              <Image
                width={400}
                height={400}
                className="w-full h-auto object-contain"
                src="/images/group.jpeg"
                alt="Header Logo"
              />
            </div>

            {/* Text Column */}
            <div className="text-center px-10 text-xl md:w-[50%]">
              <p className="text-white text-justify tracking-tight">
                With a view to setting a new benchmark in the Facilities
                Management Service industry, At Your Service Limited (AIF) was
                founded by StarkTree Group. With a workforce which will go
                beyond the need of the clients, this facilities management
                company is eyeing to redefine service standards in this sector.
                Services rendered by AIF are tailored as per requirements of the
                clients. We take pride in providing efficient and top-notch
                services by offering the best value for our clients money.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Mission */}
      <section
        className="p-10 bg-[#202f5e] bg-cover bg-center mt-1"
        style={{ backgroundImage: "url('/images/background.png')" }}
      >
        <div className="text-center px-4 bg-[#202f5e] rounded-lg md:py-10 sm:py-5">
          {/* Mission Section */}
          <div id="mission" className="flex flex-col items-center mt-3">
            <div className="sm:w-[100px] md:w-[300px] md:h-[50px] sm:h-[30px] md:-ms-10 sm:-ms-5">
              <Image
                width={200}
                height={70}
                className="w-full object-contain"
                src="/images/tir-icon.png"
                alt="Mission Icon"
              />
            </div>
            <h3 className=" md:text-3xl sm:text-xl font-bold bg-white text-black px-10 py-2 rounded-full uppercase md:mt-[150px] sm:mt-16 mb-3">
              Mission
            </h3>
            <p className="text-white text-center ">
              To provide innovative and prompt solutions to every possible
              problem related to facilities management in the most efficient
              way.
            </p>
          </div>

          {/* Vision Section */}
          <div id="vision" className="flex flex-col items-center mt-3">
            <div className="sm:w-[100px] md:w-[300px] md:h-[50px] sm:h-[30px]  ">
              <Image
                width={200}
                height={70}
                className="w-full object-contain "
                src="/images/eye-icon.png"
                alt="Vision Icon"
              />
            </div>
            <h3 className=" md:text-3xl sm:text-xl  font-bold bg-white text-black px-10 py-2 rounded-full uppercase md:mt-32 sm:mt-12 mb-3">
              Vision
            </h3>
            <p className="text-white text-center  ">
              To make people’s lives better by upholding impeccable standards at
              what we do.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
