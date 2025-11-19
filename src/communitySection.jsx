import React from "react";
import purpleelipse from "./assets/purpleelipse.svg";
import blueelipse from "./assets/blueelipse.svg";
import arrowIcon from "./assets/arrow.svg";
import googleplay from "./assets/googleplay.png";
import appstore from "./assets/appstore.png";
import export2 from "./assets/export2.png";

const CommunitySection = () => {
  return (
    <section className="bg-white fade-on-scroll">
      <img
        src={purpleelipse}
        className="z-0 absolute mx-auto right-0"
        alt=""
        srcSet=""
      />
      <img
        src={blueelipse}
        className="z-0 absolute left-0 mt-26"
        alt=""
        srcSet=""
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:px-8 text-center z-10 relative">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Connect, Share & Grow With <br className="hidden sm:inline" />
            <span className="relative text-blue-600">
              Diverse Communities
              <img
                src={arrowIcon}
                alt="underline"
                className="absolute left-0 right-0 mx-96 -bottom-2 sm:-bottom-3"
              />
            </span>
          </h2>
          <p className="mt-4 text-base font-normal sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Download whatnxt app to connect with diverse communities and prepare
            for your CUET Exam!
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <a
            href="#"
            className="inline-flex items-center bg-black text-white px-4 py-2 rounded-lg border border-white/10 hover:opacity-80 transition-opacity w-fit mx-auto sm:mx-0"
          >
            <img
              src={googleplay}
              alt="Get it on Google Play"
              className="h-9 sm:h-10"
            />
          </a>

          <a
            href="#"
            className="inline-flex items-center bg-black text-white px-4 py-2 rounded-lg border border-white/10 hover:opacity-80 transition-opacity w-fit mx-auto sm:mx-0"
          >
            <img
              src={appstore}
              alt="Download on the App Store"
              className="h-9 sm:h-10"
            />
          </a>
        </div>
        <div className="relative flex justify-center items-end h-[500px] sm:h-[600px] md:h-[400px] overflow-hidden">
          <img src={export2} alt="" srcSet="" />
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
