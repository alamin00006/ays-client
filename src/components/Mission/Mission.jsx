import Image from "next/image";

const Mission = () => {
  return (
    <div
      className="md:p-20 h-full sm:p-5 bg-[#202f5e] bg-cover bg-center  flex flex-col items-center mb-48 mt-10 custom-container"
      style={{ backgroundImage: "url('/images/background.png')" }}
    >
      {" "}
      {/* Flexbox for centering */}
      <div className="sm:w-[100px] md:w-[300px] md:h-[50px] sm:h-[30px] ">
        <Image
          width={200}
          height={70}
          className="w-full object-contain"
          src="/images/tir-icon.png"
          alt="Mission Logo"
        />
      </div>
      <h3 className=" text-3xl  bg-white font-bold text-black px-10 py-2 rounded-full uppercase mt-40 mb-3">
        Mission
      </h3>{" "}
      {/* Added margin for spacing */}
      <p className=" text-center ">
        To provide innovative and prompt solutions to every possible problem
        related to facilities management in the most efficient way.
      </p>
    </div>
  );
};

export default Mission;
