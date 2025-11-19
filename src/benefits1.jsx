import React from "react";
import dash from "./assets/dash.png";

function Benefits1() {
  return (
    <section className="w-full h-[600px] flex justify-center items-center mt-5 fade-on-scroll">
      <div className="w-full">
        <div className="w-1/2">
          <img
            src={dash}
            className="w-full h-full object-cover"
            alt=""
            srcset=""
          />
        </div>
        <div className="w-1/2"></div>
      </div>
    </section>
  );
}
export default Benefits1;
