const Banner = () => {
  return (
    <section
      id="banner"
      className="h-screen flex items-center justify-center bg-cover bg-center bg-[url('https://source.unsplash.com/1600x900/?nature,water')]"
    >
      <div className="text-center text-white bg-black bg-opacity-50 p-8 rounded">
        <h1 className="text-4xl md:text-5xl font-bold">
          Welcome to My Website
        </h1>
        <p className="mt-4 text-lg">Your vision, our mission</p>
        <button className="mt-6 btn btn-primary">Get Started</button>
      </div>
    </section>
  );
};

export default Banner;
