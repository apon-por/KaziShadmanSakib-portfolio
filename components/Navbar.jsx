import { Github, Linkedin } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        <a href="#home" className="text-lg font-semibold tracking-wide">
          APON<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#about" className="text-sm text-gray-300 hover:text-white">
            About
          </a>

          <a href="#skills" className="text-sm text-gray-300 hover:text-white">
            Skills
          </a>

          <a href="#projects" className="text-sm text-gray-300 hover:text-white">
            Projects
          </a>

          <a href="#education" className="text-sm text-gray-300 hover:text-white">
            Education
          </a>

          <a href="#contact" className="text-sm text-gray-300 hover:text-white">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-white"
          >
            <Github size={20} />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-white"
          >
            <Linkedin size={20} />
          </a>
        </div>

      </div>
    </nav>
  );
}