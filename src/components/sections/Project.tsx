import React, { useState } from "react";

interface ProjectFile {
  title: string;
  description: string;
  fileUrl?: string;
  embedUrl?: string;
}

interface Category {
  name: string;
  files: ProjectFile[];
}

const categories: Category[] = [
  {
    name: "Resume / Autobiography",
    files: [
      {
        title: "Resume",
        description:
          "An up-to-date resume in Kiswahili, English and one indigenous African language.",
        fileUrl: "files/Mwangi Preston CV.docx",
      },
      {
        title: "Autobiographical Essay",
        description: "Not less than 20 pages and not more than 30 pages.",
        fileUrl: "files/Preston Autobiography.docx",
      },
      {
        title: "Presentation of Essay",
        description:
          "PowerPoint/Prezi/Keystone presentation on autobiographical essay.",
        fileUrl: "files/Autobiography presentation.pptx",
      },
    ],
  },
  {
    name: "Innovation / Invention",
    files: [
      {
        title: "Innovation Video",
        description:
          "Video on any invention or innovation in your field.",
        embedUrl:
          "https://www.youtube.com/embed/wTzDS_YP-Os?si=NjzDn9P8DQOtQm-A",
      },
      {
        title: "Innovation Presentation",
        description:
          "PowerPoint presentation on innovation.",
        fileUrl: "files/innovation-presentation.pptx",
      },
      { 
        title: "Technology Innovation Abstract",
        description:
          "Abstract in Kiswahili, English and one indigenous language.",
        fileUrl:
          "files/Invention or innovation in Information Technology.docx",
      },
    ],
  },
  {
    name: "African Culture",
    files: [
      {
        title: "African Culture Video",
        description:
          "Video on African culture including gender awareness.",
        embedUrl:
          "https://www.youtube.com/embed/nw4uWigwlIw?si=zcqGhWigHLN69n1c",
      },
      {
        title: "African Culture Presentation",
        description:
          "Presentation demonstrating importance to specialization.",
        fileUrl:
          "files/Ruracio-The-Foundation-of-Kikuyu-Marriage.pptx",
      },
      {
        title: "African Culture Abstract",
        description:
          "Abstract in Kiswahili, English and one indigenous language.",
        fileUrl:
          "files/African culture and gender awareness.docx",
      },
    ],
  },
  {
    name: "Societal Challenges",
    files: [
      {
        title: "Societal Challenge Video",
        description:
          "Video on modern societal challenges and solutions.",
        embedUrl:
          "https://www.youtube.com/embed/T3G77uKx5lU?si=mQjDit7r4gqsL9Dw",
      },
      {
        title: "Societal Challenge Abstract",
        description:
          "Abstract on societal challenges and solutions.",
        fileUrl:
          "files/Challlenges facing modern society.docx",
      },
    ],
  },
  {
    name: "Photographic Essay",
    files: [
      {
        title: "Photographic Essay",
        description: "On cultural erosion.",
        fileUrl: "files/pictorial essay.docx",
      },
    ],
  },
];

const Project: React.FC = () => {
  const [openCategory, setOpenCategory] = useState<number | null>(null);

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#111111] flex flex-col items-center py-24 px-6"
    >
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl font-semibold mb-14 text-[#E5E5E5] text-center tracking-tight">
          My Capstone Project Files
        </h2>

        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="mb-6 border border-[#1F1F1F] rounded-lg bg-[#151515]"
          >
            <button
              onClick={() =>
                setOpenCategory(openCategory === idx ? null : idx)
              }
              className="w-full flex justify-between items-center p-6 text-left text-lg font-medium text-[#E5E5E5] hover:bg-[#1A1A1A] transition"
            >
              {cat.name}
              <span className="text-[#7A7A7A]">
                {openCategory === idx ? "−" : "+"}
              </span>
            </button>

            {openCategory === idx && (
              <ul className="px-6 pb-6 space-y-6">
                {cat.files.map((file, i) => (
                  <li
                    key={i}
                    className="bg-[#1A1A1A] p-6 rounded-md border border-[#222222]"
                  >
                    <h3 className="text-base font-medium text-[#E5E5E5] mb-2">
                      {file.title}
                    </h3>
                    <p className="text-sm text-[#B3B3B3] mb-4">
                      {file.description}
                    </p>

                    {/* If it's a video */}
                    {file.embedUrl ? (
                      <div className="relative w-full pb-[56.25%] h-0">
                        <iframe
                          src={file.embedUrl}
                          title={file.title}
                          allowFullScreen
                          className="absolute top-0 left-0 w-full h-full rounded-lg"
                        />
                      </div>
                    ) : (
                      <a
                        href={file.fileUrl}
                        download
                        className="inline-block bg-[#E5E5E5] text-black px-5 py-2.5 rounded-md font-medium hover:bg-[#D4D4D4] transition"
                      >
                        Download
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;