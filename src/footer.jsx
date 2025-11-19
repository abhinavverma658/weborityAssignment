import React from "react";
import leaf from "./assets/leaf.svg";
import logo from "./assets/logo.svg";
import googleplay from "./assets/googleplay.png";
import appstore from "./assets/appstore.png";

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-b from-[#eff8ff] via-[#dbeafe] to-[#bfdbfe] py-12 relative overflow-hidden fade-on-scroll">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <img src={leaf} alt="" srcSet="" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="flex items-center justify-center mb-2">
            <img src={logo} alt="Logo" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Start your CUET Preparation Today
            </h2>
            <p className="text-blue-500 font-bold text-lg tracking-wide uppercase">
              Download App Now!
            </p>
          </div>

          <div className="flex flex-row gap-4 mt-4 justify-center">
            <a
              href="#"
              className="flex items-center bg-black text-white px-4 py-2 rounded-lg border border-white/10 hover:opacity-80 transition-opacity w-44"
            >
              <img
                src={googleplay}
                alt="Get it on Google Play"
                className="h-8"
              />
            </a>

            <a
              href="#"
              className="flex items-center bg-black text-white px-4 py-2 rounded-lg border border-white/10 hover:opacity-80 transition-opacity w-40 justify-center"
            >
              <img src={appstore} className="h-8" />
            </a>
          </div>
        </div>

        <div className="w-full h-px bg-white my-10"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="text-blue-500/80 text-center md:text-left font-medium">
            EDUSPHERE TECHNOLOGIES LLP &copy;2024. All Rights Reserved.
          </div>
          <div className="flex gap-6 text-gray-800 font-medium">
            <a href="#" className="hover:text-blue-600 transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
