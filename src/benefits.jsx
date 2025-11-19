import React from "react";
function Benefits() {
  return (
    <section className="w-full h-[180px] flex justify-center items-start mt-86 z-50 fade-on-scroll">
      <div className="w-full mx-auto flex flex-col items-center">
        <h1 className="text-5xl font-semibold text-center">
          whatnxt <span className="blue-text">Prep</span>
        </h1>
        <img src="/src/assets/prep.svg" className="mt-2" />
        <h2 className="text-3xl font-semibold text-center text-gray-700 mt-5 z-10">
          Prepare & track your CUET preparation
        </h2>
        <div>
          <img
            src="/src/assets/saturn.svg"
            className="absolute left-30 -mt-10 z-0"
            alt="Saturn"
          />
        </div>
      </div>
    </section>
  );
}
export default Benefits;
