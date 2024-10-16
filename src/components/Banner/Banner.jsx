import Image from "next/image";

const Banner = () => {
  return (
    <section className=" w-full md:h-[calc(100vh)] sm:h-[calc(100vh-280px)]">
      {/* Background Image */}
      <div className="">
        <Image
          width={220}
          height={50}
          src="/images/group.jpeg"
          alt="Hero Background"
          quality={100}
          unoptimized={true}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
    </section>
  );
};

export default Banner;
