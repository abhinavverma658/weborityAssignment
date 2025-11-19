import React from "react";
import { BookOpen, FileText } from "lucide-react";

export default function CUETSection() {
  return (
    <div className="min-h-screen bg-white p-8 fade-on-scroll">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="w-1/2 flex justify-center items-center from-orange-400 via-pink-400 to-pink-500 rounded-2xl p-6 text-white shadow-lg bg-gradient-to-r">
              <div className="flex items-center gap-4">
                <div className="bg-orange-600 rounded-xl p-4">
                  <div className="text-3xl font-bold">97</div>
                  <div className="text-xs font-semibold">DAYS</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">Left For</div>
                  <div className="text-2xl font-bold">CUET 2024!</div>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-1">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-sm text-purple-600 font-medium mb-1">
                        Get Ready To Conquer
                      </div>
                      <div
                        className="text-lg font-bold text-white flex items-center gap-2"
                        style={{
                          background:
                            "linear-gradient(89.64deg,#9E8CF9 -1.68%,#C471ED -1.68%,#517AE0 101.61%)",
                          padding: "4px",
                          borderTopRightRadius: "20px",
                          borderBottomRightRadius: "20px",
                        }}
                      >
                        YOUR CUET SUBJECTS
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                          <img
                            src="/src/assets/setting.svg"
                            className="w-6 h-6"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-500 rounded-full w-20 h-20 flex items-center justify-center shadow-lg">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">68%</div>
                        <div className="text-xs text-white">COMPLETED</div>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-6">
                    Stay on top with easy preparation and progress tracking
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <Card
                      title="English"
                      chapters="8 Chapters"
                      percent={52}
                      bgFrom="from-blue-400"
                      bgTo="to-blue-500"
                    />
                    <Card
                      title="Physics"
                      chapters="15 Chapters"
                      percent={76}
                      bgFrom="from-purple-400"
                      bgTo="to-purple-500"
                    />
                    <Card
                      title="Geography"
                      chapters="5 Chapters"
                      percent={44}
                      bgFrom="from-blue-300"
                      bgTo="to-blue-400"
                    />
                    <Card
                      title="Political Scien..."
                      chapters="10 Chapters"
                      percent={0}
                      bgFrom="from-purple-300"
                      bgTo="to-purple-400"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 w-[30%] justify-center">
                <div className="rounded-2xl p-6 pb-0 text-white shadow-lg bg-[linear-gradient(250.48deg,#551C9B_0%,#050923_103.6%)]">
                  <BookOpen className="w-8 h-8 mb-3" />
                  <div className="font-bold text-xl mb-2">Mock Tests</div>
                  <div className=" flex justify-center p-4 rounded-t-xl bg-black bg-opacity-5 items-center w-full">
                    <div className="flex flex-col items-start justify-center w-full">
                      <div className="flex items-end gap-2">
                        <span className="text-xl font-bold">21</span>
                        <span className="text-sm">/54 Tests</span>
                      </div>
                      <div className="w-24 bg-gray-300 bg-opacity-30 rounded-full h-2 mt-3">
                        <div
                          className="bg-green-400 h-2 rounded-full"
                          style={{ width: "39%" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl p-6 pb-0 text-white shadow-lg bg-[linear-gradient(250.48deg,#1555B0_0%,#050923_103.6%)]">
                  <FileText className="w-8 h-8 mb-3" />
                  <div className="font-bold text-xl mb-2">PYQ</div>
                  <div className="mt-3 bg-black rounded-xl p-2">
                    <div className="flex items-center justify-center text-xs mb-2">
                      <span className="text-2xl font-bold">14</span>
                      <span className="text-sm">/30 Tests</span>
                    </div>
                    <div className="w-full p-1">
                      <div className="w-full bg-gray-300 bg-opacity-30 rounded-full h-2">
                        <div
                          className="bg-green-400 h-2 rounded-full"
                          style={{ width: "47%" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-25 lg:pt-20">
            <FeatureBlock
              colors={[
                "bg-blue-500",
                "bg-blue-400",
                "bg-blue-400",
                "bg-blue-300",
              ]}
              title={
                <>
                  Choose your{" "}
                  <span className="text-blue-500">CUET Subjects</span> with
                  medium
                </>
              }
            />
            <FeatureBlock
              colors={[
                "bg-purple-500",
                "bg-purple-400",
                "bg-purple-400",
                "bg-purple-300",
              ]}
              title={
                <>
                  Find all your CUET subjects, chapters and topics{" "}
                  <span className="text-blue-500">at one place</span>
                </>
              }
            />
            <FeatureBlock
              colors={[
                "bg-orange-500",
                "bg-orange-400",
                "bg-orange-400",
                "bg-orange-300",
              ]}
              title={
                <>
                  Practice with{" "}
                  <span className="text-blue-500">
                    free previous year papers
                  </span>
                </>
              }
            />
            <FeatureBlock
              colors={[
                "bg-green-500",
                "bg-green-400",
                "bg-green-400",
                "bg-green-300",
              ]}
              title={
                <>
                  Mark chapter wise completion &{" "}
                  <span className="text-blue-500">track your progress</span>
                </>
              }
            />
          </div>
        </div>

        <div className="mt-10 text-base font-semibold flex justify-center text-center">
          <h1 className="leading-10">
            All India Mock test & more premium features
            <br />
            <span className="uppercase blue-text"> coming soon!</span>
          </h1>
        </div>
        <div className="flex justify-center items-center">
          <img src="/src/assets/z.svg" alt="" />
        </div>
      </div>
    </div>
  );
}

function Card({ title, chapters, percent, bgFrom, bgTo }) {
  return (
    <div
      className={`bg-gradient-to-br ${bgFrom} ${bgTo} rounded-2xl p-4 text-white shadow-md relative overflow-hidden`}
    >
      <div className="absolute top-2 right-2 rounded-full flex items-center justify-center">
        <img src="/src/assets/k.svg" className="w-4 h-4" alt="" />
      </div>
      <div className="font-bold text-lg mb-1">{title}</div>
      <div className="text-sm mb-1">{chapters}</div>
      <div className="inline-block bg-yellow-300 text-yellow-900 text-xs px-2 py-1 rounded-full font-semibold mb-3">
        MEDIUM
      </div>
      <div className="mt-3 bg-black rounded-xl p-2">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-white">Progress</span>
          <span className="font-bold text-white">{percent}%</span>
        </div>
        <div className="w-full p-1">
          <div className="w-full bg-gray-300 bg-opacity-30 rounded-full h-2">
            <div
              className="bg-green-400 h-2 rounded-full"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureBlock({ colors, title }) {
  return (
    <div className="flex items-start gap-4">
      <div className="shrink-0 w-12 h-12 grid grid-cols-2 gap-1">
        {colors.map((c, i) => (
          <div key={i} className={`${c} rounded-sm`} />
        ))}
      </div>
      <div>
        <h3 className="text-2xl font-semibold text-gray-800">{title}</h3>
      </div>
    </div>
  );
}
