import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      {/* Background Blur Layer */}
      <div className="absolute inset-0 bg-[#0b0c10]/40 backdrop-blur-xl border-b border-white/10 shadow-lg"></div>

      <div className="relative max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <img
          src="./logo.png"
          alt="Company Logo"
          className="w-20 h-20 object-contain"
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-200 font-medium">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-[#8BC53F] transition-colors duration-200"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="px-5 py-2 rounded-full text-white font-semibold bg-linear-to-r from-[#0077C8] to-[#8BC53F] shadow-md hover:opacity-90 transition-all duration-200"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-200 hover:text-[#8BC53F] transition-colors"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0b0c10]/70 backdrop-blur-xl border-t border-white/10 shadow-xl">
          <ul className="flex flex-col items-center py-5 space-y-4 text-gray-200 font-medium">
            {["Home", "About", "Services", "Portfolio", "Contact"].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-[#8BC53F] transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
            <li>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="px-5 py-2 rounded-full text-white font-semibold bg-linear-to-r from-[#0077C8] to-[#8BC53F] shadow-md hover:opacity-90 transition-all duration-200"
              >
                Get Started
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
