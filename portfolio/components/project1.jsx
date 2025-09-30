"use client";
import React, { useState } from "react";

export default function ProjectCard() {
  const [isHovered, setIsHovered] = useState(false);

  // Replace these with your actual project data
  const project = {
    title: "My Awesome Project",
    description:
      "A responsive web application built with Next.js and Tailwind CSS. Explore amazing features and seamless user experience.",
    techStack: ["Next.js", "Tailwind CSS", "React", "TypeScript"],
    imageUrl: "/project-image.jpg", // Replace with your image path
    demoUrl: "#", // Replace with your demo URL
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-12 bg-white rounded-lg shadow-md overflow-hidden transition-all hover:shadow-lg">
      <div className="flex flex-col md:flex-row gap-4 p-6">
        {/* Left: Project Image with Hover Zoom Animation */}
        <div
          className="flex-shrink-0 relative w-full md:w-1/3 h-64 overflow-hidden rounded-lg"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <img
            src="/w1.jpg"
            alt={project.title}
            className={`object-cover w-full h-full transition-transform duration-500 ease-in-out transform ${
              isHovered ? "scale-110" : "scale-100"
            }`}
          />
        </div>
        {/* Right: Project Info */}
        <div className="flex-grow flex flex-col p-4 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">{project.title}</h2>
          <p className="text-gray-600">{project.description}</p>
          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="bg-gray-100 text-gray-700 px-3 py-1 text-sm rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
          {/* Live Demo Button */}
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg text-center transition-colors duration-300"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}
