import React from "react";
function Hero() {
  return (
    <section
      className="max-w-full h-[600px] p-12 flex justify-center fade-on-scroll"
      style={{
        backgroundImage: "url(/src/assets/hero.svg)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="w-full text-left pl-20">
        <h3 className="purple-text font-bold tracking-widest mb-10">
          BETTER LEARNING FUTURE WITH US
        </h3>
        <h1 className="text-6xl font-bold urbanist-font text-black leading-18 mb-8">
          Your <span className="blue-text">One-Stop</span> <br />
          <span className="blue-text">Solution</span> for all Streams
        </h1>
        <h1 className="text-4xl font-bold mb-4 ">
          To crack <span className="purple-text">CUET</span>{" "}
          <span className="bg-amber-300"> after +2</span>
        </h1>
        <img
          src="/src/assets/vector-1.svg"
          className="ml-32 mb-10"
          alt="vector"
        />
        <p className="text-gray-500 font-normal text-[20px] mb-10">
          A platform where students can connect through community,
          <br /> prepare for CUET exam, and explore colleges for admission
        </p>
        <a
          href="#"
          className="blue-bg text-white px-8 py-3 rounded-md font-medium hover:bg-blue-700 transition duration-300"
        >
          Download App{" "}
          <img
            src="/src/assets/right-arrow.svg"
            className="inline ml-2"
            alt="right arrow"
          />{" "}
        </a>
      </div>
    </section>
  );
}
export default Hero;
