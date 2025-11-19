import { useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./header.jsx"; // Import Header
import Hero from "./hero.jsx";
import About from "./about.jsx";
import WhatWeOffer from "./whatweoffer.jsx";
import Footer from "./footer.jsx";
import Gallery from "./gallery.jsx"; // Import Gallery
import Benefits from "./benefits.jsx"; // Import Benefits
import Cuetdashboard from "./CuetDashboard.jsx";
import Benefits1 from "./benefits1.jsx";
import UniversityExplorer from "./universityExplorer.jsx";
import TestimonialsSection from "./testimonial.jsx";
import CommunitySection from "./communitySection.jsx";

function App() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-on-scroll");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
          else entry.target.classList.remove("is-visible");
        });
      },
      { threshold: 0.22 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <About />
      <WhatWeOffer />
      <Gallery />
      <Benefits />
      <Cuetdashboard />
      <UniversityExplorer />
      <CommunitySection />
      <TestimonialsSection />
      <Footer />
      <div />
    </>
  );
}

export default App;
