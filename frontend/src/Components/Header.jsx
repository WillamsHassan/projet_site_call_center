import React, { useState } from "react";
import { Link } from "react-router-dom";
import LOGO from "../assets/LOGO.svg";
import DarkMode from "./DarkMode";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-green-600 text-white fixed w-full z-50 shadow-md">
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 py-4">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={LOGO} alt="LOGO" className="h-8 w-auto" />
          <span className="text-xl md:text-2xl font-extrabold">
            Maprime Digital
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8 text-[18px]">
          <Link to="/" className="hover:border-b-2 hover:border-fuchsia-600">
            Home
          </Link>
          <Link to="/services" className="hover:border-b-2 hover:border-fuchsia-600">
            Services
          </Link>
          <Link to="/pricing" className="hover:border-b-2 hover:border-fuchsia-600">
            Projets
          </Link>
          <Link to="/contact" className="hover:border-b-2 hover:border-fuchsia-600">
            Contact
          </Link>
          <DarkMode />
          <LanguageSwitcher />
        </nav>

        {/* Mobile Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-green-600 dark:bg-black text-white">
          <ul className="flex flex-col items-center py-6 gap-6 text-lg">
            <Link to="/" onClick={toggleMenu}>Home</Link>
            <Link to="/services" onClick={toggleMenu}>Services</Link>
            <Link to="/pricing" onClick={toggleMenu}>Projets</Link>
            <Link to="/contact" onClick={toggleMenu}>Contact</Link>
            <DarkMode />
            <LanguageSwitcher />
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;