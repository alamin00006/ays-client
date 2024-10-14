import Image from "next/image";

const Reviews = () => {
  return (
    <div className=" my-2">
      <Image
        width={1000}
        height={70}
        className=" w-full h-full object-contain"
        src={"/images/Untitled-16.jpg"}
        alt="Different Image"
      />
    </div>
  );
};

export default Reviews;
