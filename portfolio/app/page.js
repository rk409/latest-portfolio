import React from "react";
import Home from "@/Components/Home";
import About from "@/Components/About";
import Project from "@/Components/Project";
import Contact from "@/Components/Contact";
import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";

const page = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <Project />
      <Contact />
      <Footer />
    </div>
  );
};

export default page;
