import React from "react";
import dots from "./assets/dots.svg";
import bookIcon from "./assets/book.svg";
import messages2 from "./assets/messages-2.svg";
import bank from "./assets/bank.svg";

function WhatWeOffer() {
  return (
    <section className="max-w-full h-[600px] p-12 pt-0  z-30 relative fade-on-scroll">
      <img src={dots} className=" absolute -top-50 left-52 z-0" alt="dots" />
      <div className="max-w-full relative">
        <div className="relative z-10">
          <h1 className="text-6xl font-semibold text-center ">
            <span className="blue-text">What </span> We Offer
          </h1>
          <h4 className="text-3xl text-center font-medium mt-3 text-[#3F4254]">
            Our key features for student's success
          </h4>
        </div>
      </div>
      <div className="max-w-full flex justify-center items-center gap-10 mt-8">
        <div className="w-[400px] h-[400px] bg-[#FAFBFC] rounded-xl hover:shadow-lg p-6 relative z-10 flex justify-center items-center flex-col">
          <img src={bookIcon} alt="feature1" className="mb-6" />
          <h3 className="text-2xl font-semibold mb-4">CUET Preparation</h3>
          <p className="text-gray-500 text-[18px] font-normal text-center">
            Select your CUET subjects, view chapters & topics, prepare through
            free previous year questions and track your subject wise progress .
          </p>
        </div>
        <div className="w-[400px] h-[400px] bg-[#FAFBFC] rounded-xl hover:shadow-lg p-6 relative z-10 flex justify-center items-center flex-col">
          <img src={messages2} alt="feature2" className="mb-6" />
          <h3 className="text-2xl font-semibold mb-4">Bright Communities</h3>
          <p className="text-gray-500 text-[18px] font-normal text-center">
            Join a thriving group of academics, mentors, and students who are
            passionate about learning together, expanding one's knowledge, and
            creating a supportive environment
          </p>
        </div>
        <div className="w-[400px] h-[400px] bg-[#FAFBFC] rounded-xl hover:shadow-lg p-6 relative z-10 flex justify-center items-center flex-col">
          <img src={bank} alt="feature3" className="mb-6" />
          <h3 className="text-2xl font-semibold mb-4">College Exploration</h3>
          <p className="text-gray-500 text-[18px] font-normal text-center">
            Explore variety of institutions providing admin through CUET exam.
            Learn about colleges, their courses, fee structure, cut off and make
            wise decisions about your future academic pursuits.
          </p>
        </div>
      </div>
    </section>
  );
}
export default WhatWeOffer;
