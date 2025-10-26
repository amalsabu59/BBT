import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 bg-linear-to-r from-[#0077C8]/10 to-[#8BC53F]/10 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 text-center md:text-left">
        {/* Heading */}
        <motion.h2
          className="text-center text-4xl md:text-5xl font-extrabold mb-8 bg-linear-to-r from-[#8BC53F] to-[#00AEEF] bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Contact Us
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-center text-gray-300 text-lg mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Have questions or want to discuss your project? Reach out to us — our
          team will respond promptly and help you take the next step.
        </motion.p>

        {/* Contact Info Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {[
            {
              icon: <MapPin size={28} />,
              title: "Address",
              text: "Kochi, Kerala, India",
            },
            {
              icon: <Mail size={28} />,
              title: "Email",
              text: "contact@betterbytwo.com",
            },
            {
              icon: <Phone size={28} />,
              title: "Phone",
              text: "+91 9496323611",
            },
          ].map((info, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 p-6 bg-[#15171b]/80 border border-white/10 rounded-2xl shadow-lg hover:shadow-[0_0_20px_rgba(139,197,63,0.25)] transition backdrop-blur-md"
            >
              <span className="text-[#8BC53F]">{info.icon}</span>
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {info.title}
                </h3>
                <p className="text-gray-400 text-sm">{info.text}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.form
          className="max-w-3xl mx-auto grid grid-cols-1 gap-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-[#1b1d22]/60 border border-white/10 text-white placeholder-gray-400 focus:border-[#8BC53F] focus:ring-1 focus:ring-[#8BC53F] transition outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-[#1b1d22]/60 border border-white/10 text-white placeholder-gray-400 focus:border-[#8BC53F] focus:ring-1 focus:ring-[#8BC53F] transition outline-none"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-[#1b1d22]/60 border border-white/10 text-white placeholder-gray-400 focus:border-[#8BC53F] focus:ring-1 focus:ring-[#8BC53F] transition outline-none resize-none h-32"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-linear-to-r from-[#0077C8] to-[#8BC53F] text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition flex items-center justify-center gap-2"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
