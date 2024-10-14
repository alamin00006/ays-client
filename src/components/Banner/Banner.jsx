import Image from "next/image";

const Banner = () => {
  return (
    <section className="relative md:block sm:hidden w-full 2xl:h-[calc(100vh-300px)] md:h-[calc(100vh)] sm:h-[calc(100vh-280px)]  flex items-center justify-start overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          width={220}
          height={50}
          src="/images/house-keeping.jpg"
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
