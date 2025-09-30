import { Home, User, CodeXml, Mail, Linkedin, Github } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-black/80 backdrop-blur-sm rounded-full px-3 py-1 border border-white/20">
        <div className="flex items-center space-x-6">
          <a
            href="#home"
            className="text-white hover:bg-[#545252] in-hover:p-2 hover:rounded-full transition-bg duration-200"
          >
            <Home size={20} />
          </a>
          <a
            href="#About"
            className="text-white hover:bg-[#545252] in-hover:p-2 hover:rounded-full transition-bg duration-200"
          >
            <User size={20} />
          </a>
          <a
            href="#projects"
            className="text-white hover:bg-[#545252] in-hover:p-2 hover:rounded-full transition-bg duration-200"
          >
            <CodeXml size={20} />
          </a>
          <a
            href="#contact"
            className="text-white hover:bg-[#545252] in-hover:p-2 hover:rounded-full transition-bg duration-200"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/rahul-kumar-717856275/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:bg-[#545252] in-hover:p-2 hover:rounded-full transition-bg duration-200"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://github.com/rk409"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:bg-[#545252] in-hover:p-2 hover:rounded-full transition-bg duration-200"
          >
            <Github size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
