import React from "react";
import RevealOnScroll from "./RevealOnScroll";

const Home: React.FC = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#111111] flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-6 relative">
          <h1 className="text-5xl md:text-7xl font-semibold mb-6 text-[#E5E5E5] leading-tight pt-20 tracking-tight">
            Hello, I'm Preston
          </h1>

          <div className="flex flex-col items-center justify-center pb-28 relative max-w-4xl mx-auto">
            
            {/* Decorative image - subtle + matte */}
            <img
              src="/data.jpeg"
              alt="Data"
              className="w-28 h-36 object-contain absolute left-0 -top-6 opacity-20 grayscale"
            />

            <img
              src="/data.jpeg"
              alt="Data"
              className="absolute bottom-0 right-0 w-28 h-28 opacity-10 pointer-events-none grayscale"
            />

            <p className="text-[#B3B3B3] text-lg md:text-xl mt-24 leading-relaxed font-light">
              I'm a passionate tech developer with a strong foundation in AI
              development, specializing in building deep learning models for
              data analysis and machine learning systems.
              <br /><br />
              I focus on transforming ideas into real-world solutions that
              create meaningful impact. I am driven by intelligent systems and
              understanding how they operate across different scales.
            </p>
          </div>

          <div className="flex justify-center space-x-6 mt-6">
            <a
              href="#projects"
              className="bg-[#1C1C1C] text-[#E5E5E5] py-3 px-8 rounded-md font-medium transition duration-300 hover:bg-[#262626] border border-[#2A2A2A]"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-[#2A2A2A] text-[#B3B3B3] py-3 px-8 rounded-md font-medium transition duration-300 hover:bg-[#1A1A1A]"
            >
              Contact Me
            </a>

            <a
              href="files/Preston Mwangi CV.pdf"
              download="files/Preston Mwangi CV.pdf"
              className="bg-[#E5E5E5] text-black py-3 px-8 rounded-md font-medium transition duration-300 hover:bg-[#D4D4D4]"
            >
              Download CV
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Home;
