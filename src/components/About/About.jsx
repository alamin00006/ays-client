import Image from "next/image";

const About = () => {
  return (
    <section id="about">
      <div className=" mt-2">
        <Image
          width={1000}
          height={70}
          className=" w-full h-full object-contain"
          src={"/images/Untitled-1.jpg"}
          alt="Different Image"
        />
      </div>
    </section>
    // <section
    //   id="about"
    //   className="p-20 bg-[#202f5e] bg-cover bg-center"
    //   style={{ backgroundImage: "url('/images/background.png')" }} // Update with your image path
    // >
    //   <div className="text-center px-4 bg-[#202f5e] rounded-lg py-10">
    //     <div className="flex items-center justify-center mb-5">
    //       <div className="sm:w-[100px] md:w-[130px] md:h-[30px] sm:h-[30px] mt-[-100px]">
    //         <Image
    //           width={200}
    //           height={70}
    //           className="w-full object-contain"
    //           src="/images/logo.png"
    //           alt="Header Logo"
    //         />
    //       </div>
    //       <h2 className="text-3xl uppercase md:text-4xl font-bold mb-6 text-white flex items-center justify-center">
    //         About AIF
    //       </h2>
    //     </div>
    //     <div className="px-10 text-xl">
    //       <p className="text-white text-justify ">
    //         With a view to setting a new benchmark in the Facilities Management
    //         Service industry, At Your Service Limited (AIF) was founded by
    //         StarkTree Group. With a workforce which will go beyond the need of
    //         the clients, this facilities management company is eyeing to
    //         redefine service standards in this sector. Services rendered by AIF
    //         are tailored as per requirements of the clients. We take pride in
    //         providing efficient and top-notch services by offering the best
    //         value for our clients money.
    //       </p>

    //       {/* Mission Section */}
    //       <div className="flex flex-col items-center mt-3">
    //         {" "}
    //         {/* Flexbox for centering */}
    //         <div className="sm:w-[100px] md:w-[300px] md:h-[50px] sm:h-[30px] ">
    //           <Image
    //             width={200}
    //             height={70}
    //             className="w-full object-contain"
    //             src="/images/tir-icon.png"
    //             alt="Mission Logo"
    //           />
    //         </div>
    //         <h3 className=" text-3xl font-bold bg-white text-black px-10 py-2 rounded-full uppercase mt-36 mb-3">
    //           Mission
    //         </h3>{" "}
    //         {/* Added margin for spacing */}
    //         <p className="text-white text-center ">
    //           To provide innovative and prompt solutions to every possible
    //           problem related to facilities management in the most efficient
    //           way.
    //         </p>
    //       </div>

    //       {/* Vision Section */}
    //       <div className="flex flex-col items-center mt-3">
    //         {" "}
    //         {/* Flexbox for centering */}
    //         <div className="sm:w-[100px] md:w-[300px] md:h-[50px] sm:h-[30px]  ">
    //           <Image
    //             width={200}
    //             height={70}
    //             className="w-full object-contain "
    //             src="/images/eye-icon.png"
    //             alt="Mission Logo"
    //           />
    //         </div>
    //         <h3 className=" text-3xl  font-bold bg-white text-black px-10 py-2 rounded-full uppercase mt-32 mb-3">
    //           Vision
    //         </h3>
    //         <p className="text-white text-center  ">
    //           To make people’s lives better by upholding impeccable standards at
    //           what we do.
    //         </p>
    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
};

export default About;
