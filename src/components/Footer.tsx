import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Contact Us</h3>
          <div className="flex items-center gap-2">
            <MapPin className="text-[#8BC53F]" size={20} />
            <span>Kochi, kerala, India</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="text-[#8BC53F]" size={20} />
            <span>contact@betterbytwo.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="text-[#8BC53F]" size={20} />
            <span>+91 9496323611</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#home" className="hover:text-[#8BC53F] transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#8BC53F] transition">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#8BC53F] transition">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#8BC53F] transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#8BC53F] transition">
              <Instagram size={20} />
            </a>

            <a href="#" className="hover:text-[#8BC53F] transition">
              <Linkedin size={20} />
            </a>
          </div>
          <p className="text-gray-500 text-sm mt-4">
            &copy; {new Date().getFullYear()} betterbytwo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
