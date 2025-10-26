"use client";
import { motion } from "framer-motion";
import { Monitor, Cpu, Zap, Settings, Cloud, RefreshCcw } from "lucide-react";

const Services = () => {
  const services = [
    {
      name: "Web & Mobile App Development",
      icon: <Monitor size={36} />,
      desc: "Crafting fast, responsive, and feature-rich digital products that deliver seamless experiences.",
    },
    {
      name: "AI & Machine Learning",
      icon: <Cpu size={36} />,
      desc: "Integrating intelligent automation and predictive analytics to power smarter decisions.",
    },
    {
      name: "UI/UX Design",
      icon: <Zap size={36} />,
      desc: "Creating visually striking interfaces that engage users and drive conversions.",
    },
    {
      name: "IT Consulting",
      icon: <Settings size={36} />,
      desc: "Providing expert technical guidance to optimize business processes and technology stacks.",
    },
    {
      name: "DevOps & Automation",
      icon: <Cloud size={36} />,
      desc: "Enhancing development speed and reliability through CI/CD and automated infrastructure.",
    },
    {
      name: "Maintenance & Support",
      icon: <RefreshCcw size={36} />,
      desc: "Ensuring your systems remain secure, stable, and up-to-date with proactive support.",
    },
  ];

  return (
    <section
      id="services"
      className="relative py-24 bg-linear-to-r from-[#0077C8]/10 to-[#8BC53F]/10 text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          className="text-center text-4xl md:text-5xl font-extrabold mb-8 bg-linear-to-r from-[#8BC53F] to-[#00AEEF] bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Services
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-center text-gray-300 text-lg mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Empowering innovation through smart design, intelligent systems, and
          scalable engineering.
        </motion.p>

        {/* Zig-Zag Layout */}
        <div className="relative space-y-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={`relative flex flex-col md:flex-row items-center gap-8 ${
                index % 2 === 0
                  ? "md:justify-start md:pl-10"
                  : "md:justify-end md:pr-10"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div
                className={`md:w-1/2 flex items-center ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                <div className="relative group">
                  {/* Glowing Border Card */}
                  <div className="absolute inset-0 bg-linear-to-r from-[#8BC53F] to-[#00AEEF] rounded-2xl blur-md opacity-30 group-hover:opacity-70 transition"></div>
                  <div className="relative z-10 p-6 md:p-8 bg-[#0f172a]/80 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg hover:shadow-[0_0_25px_rgba(0,174,239,0.3)] transition duration-300 max-w-md">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="text-[#8BC53F]">{service.icon}</div>
                      <h3 className="text-xl md:text-2xl font-semibold text-white">
                        {service.name}
                      </h3>
                    </div>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Zig-Zag Connector Line */}
              <div
                className={`hidden md:block absolute top-1/2 w-[2px] h-24 bg-linear-to-b from-[#8BC53F] to-[#00AEEF] ${
                  index % 2 === 0
                    ? "left-1/2 -translate-x-[40%]"
                    : "right-1/2 translate-x-[40%]"
                }`}
              ></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
