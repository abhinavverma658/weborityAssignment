import React from "react";
import Icons from "./assets/Icons.svg";
import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpg";
import greensvg from "./assets/greensvg.svg";
import aboutshade from "./assets/aboutshade.svg";

function About() {
  return (
    <section className="max-w-full h-[600px] p-12 flex justify-center items-center mt-18 fade-on-scroll">
      <div className="w-1/2 text-left pl-20 flex gap-4 pr-10">
        <div className="relative rounded-xl w-[33.3%] h-[400px]">
          <img
            src={Icons}
            alt="icon"
            className="absolute w-full h-full z-0 -ml-16 rounded-xl"
          />
          <img
            src={img1}
            className="relative object-cover  hover:scale-[1.02] transition rounded-xl z-10"
            style={{ height: "400px", width: "100%" }}
          />
        </div>
        <div className="rounded-xl w-[33.3%] h-[400px] -mt-20">
          <img
            src={img2}
            className="object-cover rounded-xl hover:scale-[1.02] transition"
            style={{ height: "400px" }}
            width="100%"
          />
        </div>
        <div className="rounded-xl w-[33.3%] h-[400px] -mt-12">
          <img
            src={img3}
            className="object-cover rounded-xl hover:scale-[1.02] transition"
            style={{ height: "400px" }}
            width="100%"
          />
        </div>
      </div>
      <div className="w-1/2 text-left pl-10">
        <div className="relative">
          <img src={greensvg} className="absolute -ml-8 -mt-3" />
          <h1 className="text-6xl font-bold">
            <span className="blue-text">Who</span> we are ?
          </h1>
        </div>
        <h4 className="text-3xl font-semibold mt-5">
          Feeling lost on your path to college? Whatnxt is here!
        </h4>
        <p className="mt-5 text-[20px] text-gray-500 font-normal">
          Welcome to whatnxt, the best place to get help passing the Common
          University Entrance Exam (CUET) and starting your academic career.
          <br />
          We make CUET prep a breeze, connect you with a supportive community,
          and unlock a world of educational resources.
        </p>
        <h5 className="italic blue-text mt-4 font-semibold text-[20px] z-10">
          Start your CUET preparation journey today!
        </h5>
        <img
          src={aboutshade}
          alt="shade"
          className="absolute z-0 right-16 -mt-26"
        />
      </div>
    </section>
  );
}
export default About;
