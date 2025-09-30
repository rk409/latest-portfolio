import React from "react";
import { Instagram } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full bg-black text-white py-10 px-6 flex items-center justify-center space-x-12">
      {/* Left Side - Copyright */}
      <p className="text-m text-gray-300">
        © 2025 <span className="font-semibold">Rahul</span>. All rights
        reserved.
      </p>

      {/* Right Side - Download Code */}
      <a
        href="https://www.instagram.com/r4hu2022/?next=%2F&hl=en"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-m text-gray-300 hover:text-white transition"
      >
        <Instagram className="text-lg" />
        Stay Connected
      </a>
    </footer>
  );
}
export default Footer;
