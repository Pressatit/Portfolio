import React from "react";
import RevealOnScroll from "./RevealOnScroll";

const skills = {
  frontend: ["React", "Streamlit"],
  backend: ["Java", "Python", "C++","fastAPI"],
};

const SkillBadge: React.FC<{ tech: string }> = ({ tech }) => (
  <span
    className="bg-[#1A1A1A] text-[#B3B3B3] py-1.5 px-4 rounded-full text-sm 
               border border-[#2A2A2A]
               transition duration-300 hover:bg-[#222222] hover:text-[#E5E5E5]"
  >
    {tech}
  </span>
);

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#111111] flex items-center justify-center py-24"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-6">

          {/* Heading */}
          <h2 className="text-3xl font-semibold mb-12 text-[#E5E5E5] text-center tracking-tight">
            About Me
          </h2>

          {/* Intro */}
          <div className="rounded-lg p-10 border border-[#1F1F1F] transition duration-300">
            <p className="text-[#B3B3B3] mb-8 leading-relaxed font-light">
              I am an Information Technology student passionate about technology,
              innovation, and continuous learning. I enjoy working on projects
              involving software development and artificial intelligence,
              particularly in web development and computer vision.
              <br /><br />
              I am motivated by challenges that help me grow both technically
              and personally, and I aim to use my skills to develop solutions
              that positively impact communities.
            </p>

            {/* Skills */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-lg font-medium mb-6 text-[#E5E5E5] tracking-wide">
                  Frontend
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.frontend.map((tech) => (
                    <SkillBadge key={tech} tech={tech} />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-6 text-[#E5E5E5] tracking-wide">
                  Backend
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.backend.map((tech) => (
                    <SkillBadge key={tech} tech={tech} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Education & Work */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

            <article className="p-8 rounded-lg border border-[#1F1F1F] transition duration-300 hover:bg-[#151515]">
              <h3 className="text-lg font-medium mb-6 text-[#E5E5E5] tracking-wide">
                Education
              </h3>

              <ul className="list-disc list-inside text-[#B3B3B3] space-y-3 leading-relaxed">
                <li>
                  <strong className="text-[#E5E5E5]">
                    BSc. Information Technology
                  </strong>, Dedan Kimathi University of Technology (2022–2026)
                </li>
                <li>
                  Relevant Coursework: Data Science, Web Development,
                  Mobile Development
                </li>
              </ul>
            </article>

            <article className="p-8 rounded-lg border border-[#1F1F1F] transition duration-300 hover:bg-[#151515]">
              <h3 className="text-lg font-medium mb-6 text-[#E5E5E5] tracking-wide">
                Work Experience
              </h3>
              <div className="space-y-6 text-[#B3B3B3] leading-relaxed">
    
                <div>
                  <h4 className="font-medium text-[#E5E5E5]">
                    Intern — Murang'a County IT department(2024)
                  </h4>
                  <p>
                    Assisted in building front-end components and setting up networks.
                  </p>
                </div>
              </div>
            </article>

          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default About;
