import React from "react";
import DottedMap from "dotted-map";

function Gallery() {
  return (
    <section className="w-full h-[600px] flex justify-center items-center fade-on-scroll">
      <div className="w-1/2 h-full">
        <img
          src="/src/assets/gallery1.png"
          className="w-full h-full object-cover pr-3"
          alt=""
          srcSet=""
        />
        <div className=" flex justify-center items-center gap-3 mt-3">
          <div className="w-[70%] h-60">
            <img
              src="/src/assets/gallery2.jpg"
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="w-[30%] h-60 pr-3">
            <img
              src="/src/assets/gallery3.jpg"
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="w-1/2  h-full items-center justify-center relative">
        <div className="relative w-full h-full bg-[#181C32]">
          <img
            src="/src/assets/dotted-map.png"
            className="w-full h-full absolute z-0 object-cover"
            alt="dotted map"
          />
          <div className="w-full h-full z-40 relative flex flex-col items-start text-left justify-center pl-12">
            <h1 className="purple-text tracking-wider uppercase text-xl font-semibold text-left pt-16 mb-3">
              Bright Communities
            </h1>
            <h2 className="text-white text-4xl font-bold mb-6 leading-snug">
              Join CUET aspirant community to
              <br /> stay up-to-date
            </h2>
            <div
              className="w-[100%] max-w-2xl bg-[#181C32]/80  rounded-lg p-6 grid grid-cols-2 gap-6 text-white text-sm relative"
              style={{ backdropFilter: "blur(2px)" }}
            >
              <div className="flex items-center">
                <span className="text-4xl font-bold text-white/30 mr-4">
                  01
                </span>
                <span className="h-[90%] w-2 bg-white/20 mr-4" />
                <span className="font-normal text-lg leading-snug">
                  Join your favourite community channel for updates, mutual
                  learning &amp; growth.
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-4xl font-bold text-white/30 mr-4">
                  02
                </span>
                <span className="h-[90%] w-2 bg-white/20 mr-4" />
                <span className="font-normal text-lg leading-snug">
                  Interact &amp; share information through community threads.
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-4xl font-bold text-white/30 mr-4">
                  03
                </span>
                <span className="h-[90%] w-2 bg-white/20 mr-4" />
                <span className="font-normal text-lg leading-snug">
                  Send one to one message to fellow learners &amp; help each
                  other in CUET preparation
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-4xl font-bold text-white/30 mr-4">
                  04
                </span>
                <span className="h-[90%] w-3 bg-white/20 mr-4" />
                <span className="font-normal text-lg leading-snug">
                  Receive timely updates on CUET admissions and other relevant
                  news, ensuring you’re always up-to-date.
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className=" flex justify-center items-center gap-3 mt-3">
          <div className="w-[70%] h-60">
            <img
              src="/src/assets/gallery4.jpg"
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="w-[30%] h-60">
            <img
              src="/src/assets/gallery5.jpg"
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}
export default Gallery;
