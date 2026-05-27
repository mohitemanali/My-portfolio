import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";

// Components
import Loader from "./components/Loader";
import MouseGlow from "./components/MouseGlow";
import Particles from "./components/Particles";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";

// Sections
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Leadership from "./sections/Leadership";
import AdditionalInfo from "./sections/AdditionalInfo";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Intro Loader Screen */}
      <AnimatePresence mode="wait">
        {isLoading && <Loader finishLoading={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen bg-bgDark text-textLight overflow-hidden">
          {/* Top Scroll Indicator */}
          <ScrollProgress />

          {/* Nav Bar */}
          <Navbar />

          {/* Mouse Follow Radial Glow */}
          <MouseGlow />

          {/* Ambient Particles */}
          <Particles />

          {/* Sections Core Layout */}
          <main className="relative z-10">
            {/* Hero Banner */}
            <Hero />

            {/* Profile Brief */}
            <About />

            {/* Matrix of Skills */}
            <Skills />

            {/* Timeline Experience */}
            <Experience />

            {/* Showcase grid of Projects */}
            <Projects />

            {/* Academics */}
            <Education />

            {/* Certs list */}
            <Certifications />

            {/* Contributions */}
            <Leadership />

            {/* Availability details */}
            <AdditionalInfo />

            {/* Contact portal */}
            <Contact />
          </main>

          {/* Footer information */}
          <Footer />
        </div>
      )}
    </>
  );
}
