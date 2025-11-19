import React from "react";
import { Star } from "lucide-react";
import alisha from "./assets/alisha.jpg";
import curtis from "./assets/curtis.jpg";
import lucas from "./assets/lucas.jpg";
import quoteIcon from "./assets/quote.svg";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Alisha Micheal",
      role: "Graphic Designer",
      image: alisha,
      quote:
        "You made it so simple. My new site is so much faster and easier to work with than my old site.",
      rating: 5,
    },
    {
      name: "Curtis Rhodes",
      role: "Digital Marketer",
      image: curtis,
      quote:
        "Simply the best. Better than all the rest. I'd recommend this product to beginners and advanced users.",
      rating: 5,
    },
    {
      name: "Lucas Mann",
      role: "student",
      image: lucas,
      quote:
        "Must have book for all, who want to be Product Designer or Interaction Designer.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8 fade-on-scroll">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            What <span className="text-blue-500">people say</span> about us
          </h2>
          <p className="text-gray-500 font-normal text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            With lots of unique blocks, you can easily build a page without
            coding. Build your next landing page.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
            >
              <div className="mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-gray-100"
                />
              </div>

              <h3 className="text-3xl text-blue-500 mb-1 water-brush-regular italic font-light">
                {testimonial.name}
              </h3>

              <p className="text-gray-700 text-sm mb-4 font-medium">
                {testimonial.role}
              </p>

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <div className="text-gray-300 text-6xl items-s leading-none mb-4">
                <img src={quoteIcon} className="mb-2" />
                <p className="text-gray-500 italic  font-normal leading-relaxed text-base">
                  "{testimonial.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
