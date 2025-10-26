import { motion } from "framer-motion";
import { Users, Globe, Target } from "lucide-react";

const About = () => {
  const highlights = [
    {
      title: "Our Mission",
      description:
        "To empower businesses with innovative, data-driven solutions and next-gen technology for scalable growth.",
      icon: <Target size={28} />,
    },
    {
      title: "Global Presence",
      description:
        "We provide solutions to clients worldwide, ensuring seamless technology integration across industries.",
      icon: <Globe size={28} />,
    },
    {
      title: "Expert Team",
      description:
        "A dedicated team of developers, designers, and strategists delivering exceptional results every time.",
      icon: <Users size={28} />,
    },
  ];

  return (
    <section
      id="about"
      className="pt-24 bg-linear-to-r from-[#0077C8]/10 to-[#8BC53F]/10  text-white"
    >
      <div className="max-w-7xl mx-auto px-6 text-center md:text-left">
        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold mb-8 bg-linear-to-r from-[#8BC53F] to-[#00AEEF] bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Us
        </motion.h2>

        {/* Description */}
        <motion.p
          className=" text-gray-300 text-lg mb-16 max-w-3xl"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          We help businesses innovate and grow through technology, design, and
          strategy. Our focus is delivering results that matter.
        </motion.p>

        {/* Highlights Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              className="flex flex-col md:items-start items-center gap-4 p-6 bg-[#15171b] border border-white/10 rounded-2xl shadow-lg hover:shadow-[0_0_20px_rgba(139,197,63,0.3)] transition cursor-pointer"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-[#8BC53F]">{item.icon}</div>
              <h3 className="text-lg md:text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm md:text-base">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
