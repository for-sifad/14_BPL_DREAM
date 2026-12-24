
import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import logo from "../../assets/logo.png";
import currency from "../../assets/currency.png";

const Navbar = ({coin}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Fixture", href: "#fixture" },
    { name: "Teams", href: "#teams" },
    { name: "Schedules", href: "#schedules" },
  ];

  return (
    <nav className="max-w-6xl mx-auto px-4 py-5">
      <div className="flex items-center justify-between">

        {/* Logo */}
        <a href="#home">
          <img
            src={logo}
            alt="Cricket Logo"
            className="w-12 h-12 object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">

          <ul className="flex items-center gap-7 text-sm text-gray-600">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-black transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Coin Balance */}
          <button className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-gray-50 transition">
            <span>{coin} Coin</span>
            <img
              src={currency}
              alt="Coin"
              className="w-4 h-4 object-contain"
            />
          </button>
        </div>

        {/* Mobile Right Side */}
        <div className="flex md:hidden items-center gap-3">

          {/* Coin Balance */}
          <button className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold">
            <span>{coin} Coin</span>
            <img
              src={currency}
              alt="Coin"
              className="w-4 h-4 object-contain"
            />
          </button>

          {/* Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-gray-800 p-1"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-60 opacity-100 mt-5" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4 border-t border-gray-100 pt-5 text-sm text-gray-600">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block hover:text-black transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
