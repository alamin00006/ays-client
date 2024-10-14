import Image from "next/image";

const CivilService = () => {
  return (
    <div className=" mt-2">
      <Image
        width={1000}
        height={70}
        className=" w-full h-full object-contain"
        src={"/images/Untitled-15.jpg"}
        alt="Different Image"
      />
    </div>
  );
};

export default CivilService;
