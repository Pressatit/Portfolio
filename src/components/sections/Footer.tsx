import React from "react";
import { FaInstagram, FaLinkedin, FaWhatsapp, FaTwitter } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] border-t border-[#1F1F1F] text-[#B3B3B3] py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        {/* Name + Copyright */}
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h2 className="text-2xl font-semibold text-[#E5E5E5] tracking-tight">
            Preston Wachira
          </h2>
          <p className="text-sm mt-2 text-[#7A7A7A]">
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-8 text-xl">
          <a
            href="https://www.instagram.com/naitwa_press"
            target="_blank"
            rel="noopener noreferrer"
            className="transition duration-300 hover:text-[#E5E5E5] hover:opacity-80"
          >
            <FaInstagram />
          </a>

          <a
            href="https://x.com/@kimmy_1u"
            target="_blank"
            rel="noopener noreferrer"
            className="transition duration-300 hover:text-[#E5E5E5] hover:opacity-80"
          >
            <FaTwitter />
          </a>

          <a
            href="https://wa.me/yourwhatsapplink"
            target="_blank"
            rel="noopener noreferrer"
            className="transition duration-300 hover:text-[#E5E5E5] hover:opacity-80"
          >
            <FaWhatsapp />
          </a>

          <a
            href="https://www.linkedin.com/in/preston-mwangi-8b69a9251/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition duration-300 hover:text-[#E5E5E5] hover:opacity-80"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
