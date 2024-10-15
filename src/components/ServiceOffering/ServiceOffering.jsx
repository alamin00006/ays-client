import Image from "next/image";
import ElectroMechanicalService from "./ElectroMechanicalService";
import CivilService from "./CivilService";

const ServiceOffering = () => {
  return (
    <>
      <div id="services" className=" mt-2">
        <Image
          width={1000}
          height={70}
          className=" w-full h-full object-contain"
          src={"/images/Untitled-12.jpg"}
          alt="Different Image"
        />
      </div>
      <ElectroMechanicalService />
      <CivilService />
    </>
  );
};

export default ServiceOffering;
