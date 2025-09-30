"use client";
import React from "react";

const Project = () => {
  const projects = [
    {
      title: "SwapZest",
      description:
        "Its an ecommerce platform that provide best deal for refurbished product",
      features: [
        "To sell your old items with best prize",
        "To buy refurbished items in best condition and better prize",
      ],
      image: "/swapzest.png",
      techStack: ["React.js", "Tailwind CSS", "Node.js"],
    },
    {
      title: "Kapde",
      description:
        "A digital Indian Ecommerce platform which helps to buy best qualtiy clothes",
      features: [
        "2 step quality check product",
        "Easy to use",
        "Also become a seller",
      ],
      image: "/kapde.png",
      techStack: ["Next.js", "TypeScript", "MongoDB", "express.js"],
    },
    {
      title: "Ithubservice",
      description: "A digital software solution agency",
      features: [
        "Its provide multiple service in software feild",
        "They help to grow your business with good tech",
        "Its do all service in best prize",
      ],
      image: "/ihs.png",
      techStack: ["Vue.js", "Node.js", "PostgreSQL", "D3.js"],
    },
  ];

  return (
    <div id="projects" className="min-h-screen  text-white p-8">
      <div className="text-center mb-16 animate-fade-down">
        <p className="text-lg text-gray-400 uppercase mb-4">
          Explore my Creation
        </p>
        <h1
          className="text-5xl font-bold bg-gradient-to-r from-blue-700 via-pink-600 to-red-700 bg-clip-text text-transparent animate-gradient-move"
          style={{
            backgroundSize: "200% 200%",
          }}
        >
          My Projects
        </h1>
      </div>

      <div className="flex flex-col gap-12 max-w-5xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col lg:flex-row  backdrop-blur-md border border-gray-700/30 rounded-xl overflow-hidden  transition-all duration-300 animate-fade-up"
            style={{
              animationDelay: `${index * 200}ms`,
            }}
          >
            {/* Left Side: Content */}
            <div className="flex-1 p-6 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              <p className="text-gray-400 mb-4">{project.description}</p>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-300 mb-2">
                  Key Features:
                </h4>
                <ul className="list-disc list-inside text-gray-400 space-y-1">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="text-sm">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-300 mb-2">
                  Tech Stack:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-sm bg-gray-800 rounded-full text-gray-300 hover:bg-gray-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Image */}
            <div className="flex-1 relative min-h-[260px] lg:min-h-[350px] flex items-center justify-center">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-300"
                style={{ maxHeight: "350px" }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-60" />
            </div>
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient-move {
            animation: gradientMove 3s ease-in-out infinite;
          }
          @keyframes fade-down {
            0% {
              opacity: 0;
              transform: translateY(-20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fade-up {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-down {
            animation: fade-down 0.8s ease-out forwards;
          }
          .animate-fade-up {
            opacity: 0;
            animation: fade-up 0.8s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default Project;
