import React from "react";
import { Search, Home, Calendar, Users } from "lucide-react";
import export1 from "./assets/export1.png";

const UniversityExplorer = () => {
  const features = [
    {
      colors: ["bg-blue-400", "bg-blue-500", "bg-blue-300", "bg-blue-200"],
      text: "Find all CUET participating universities at one place",
    },
    {
      colors: [
        "bg-purple-400",
        "bg-purple-500",
        "bg-purple-300",
        "bg-purple-200",
      ],
      text: "Search among universities & save them to favorites",
    },
    {
      colors: [
        "bg-orange-400",
        "bg-orange-500",
        "bg-orange-300",
        "bg-orange-200",
      ],
      text: "Check university courses along with eligibility, fee, previous year cut offs and admission status.",
    },
    {
      colors: [
        "bg-emerald-400",
        "bg-emerald-500",
        "bg-emerald-300",
        "bg-emerald-200",
      ],
      text: "Check university details like amenities and view university campus photographs.",
    },
    {
      colors: ["bg-red-400", "bg-red-500", "bg-red-300", "bg-red-200"],
      text: "Save your favourite university for CUET application",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8 fade-on-scroll">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-3 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold">
            University <span className="text-blue-500">Explorer</span>
          </h1>
          <p className="text-xl text-gray-600 font-normal">
            Prepare & track your CUET preparation
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6 pt-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 grid grid-cols-2 gap-1">
                    {feature.colors.map((color, i) => (
                      <div key={i} className={`${color} rounded-sm`}></div>
                    ))}
                  </div>

                  <p className="text-gray-800 text-lg leading-relaxed pt-1 font-semibold">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex justify-center items-center">
            <img src={export1} alt="" srcset="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversityExplorer;
