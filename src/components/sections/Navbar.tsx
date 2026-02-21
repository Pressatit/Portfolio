import React, { useEffect } from "react";

interface NavbarProps {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Navbar: React.FC<NavbarProps> = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-[#111111]/90 backdrop-blur-md border-b border-[#1F1F1F]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <a
            href="#home"
            className="text-lg font-medium tracking-wide text-[#E5E5E5]"
          >
            Preston’s <span className="text-[#B3B3B3]">Portfolio</span>
          </a>

          {/* Mobile Menu Icon */}
          <div
            className="w-7 h-5 relative cursor-pointer z-40 md:hidden text-[#E5E5E5]"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            &#9776;
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10">
            <a
              href="#home"
              className="text-[#B3B3B3] transition duration-300 hover:text-[#E5E5E5]"
            >
              Home
            </a>

            <a
              href="#about"
              className="text-[#B3B3B3] transition duration-300 hover:text-[#E5E5E5]"
            >
              About
            </a>

            <a
              href="#projects"
              className="text-[#B3B3B3] transition duration-300 hover:text-[#E5E5E5]"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="text-[#B3B3B3] transition duration-300 hover:text-[#E5E5E5]"
            >
              Contact
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
