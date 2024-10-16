import Image from "next/image";

const Vision = () => {
  return (
    <div
      className="md:p-20 h-full sm:p-5 bg-[#202f5e] bg-cover bg-center  flex flex-col items-center mb-48 mt-10 custom-container"
      style={{ backgroundImage: "url('/images/background.png')" }}
    >
      {" "}
      {/* Flexbox for centering */}
      <div className="sm:w-[100px] md:w-[300px] md:h-[50px] sm:h-[30px]  ">
        <Image
          width={200}
          height={70}
          className="w-full object-contain "
          src="/images/eye-icon.png"
          alt="Mission Logo"
        />
      </div>
      <h3 className=" text-3xl   font-bold bg-white text-black px-10 py-2 rounded-full uppercase mt-36 mb-3">
        Vision
      </h3>
      <p className=" text-center  ">
        To make people’s lives better by upholding impeccable standards at what
        we do.
      </p>
    </div>
  );
};

export default Vision;
