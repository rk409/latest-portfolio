"use client";
import React from "react";
import { Hand, Download } from "lucide-react";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative px-4"
    >
      {/* Glowing arc background */}
      <div className="glow-arc"></div>

      <div className="text-center max-w-4xl mx-auto">
        {/* Status Tag */}
        <div className="inline-block bg-black/80 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/10 glow-strong">
          <span className="text-white text-sm font-medium">
            Actively Seeking Job Opportunities
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Creating Clean, Modern & Impactful Web Interfaces
        </h1>

        {/* Description */}
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
          Hello, I’m Rahul, a Mern Stack Developer with a passion for crafting
          clean, efficient, and engaging applications.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => {
              window.location.href = "#contact";
            }}
            className="group bg-transparent border border-white/20 rounded-full px-8 py-4 text-white hover:bg-white/10 transition-all duration-300 glow hover:glow-strong flex items-center space-x-2 cursor-pointer"
          >
            <Hand size={20} className="group-hover:animate-bounce" />

            <span>Let's Connect</span>
          </button>
          <button className="group bg-transparent border border-white/20 rounded-full px-8 py-4 text-white hover:bg-white/10 transition-all duration-300 glow hover:glow-strong flex items-center space-x-2">
            <a
              href="/rahul bt (3).docx"
              download={"/rahul bt (3).docx"}
              rel="noopener noreferrer"
              className="flex items-center space-x-2"
            >
              <span>My Resume</span>
              <Download size={20} className="group-hover:animate-bounce" />
            </a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Home;
