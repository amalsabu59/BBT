import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const codeLines = [
  "import { useAI, useCloud, useAutomation } from '@yourcompany/core';",
  "",
  "// ⚡ Building smarter, faster, and scalable digital experiences",
  "const InnovationHub = () => {",
  "  const ai = useAI({ model: 'next-gen' });",
  "  const cloud = useCloud({ region: 'global' });",
  "  const automate = useAutomation('business-process');",
  "",
  "  const launch = () => {",
  "    ai.analyze('growth-opportunities');",
  "    cloud.deploy('seamless-infrastructure');",
  "    automate.optimize('customer-experience');",
  "  };",
  "",
  "  return (",
  "    <button onClick={launch} className='btn-primary'>",
  "      Launch Innovation 🚀",
  "    </button>",
  "  );",
  "};",
  "",
  "export default InnovationHub;",
];

const highlightCode = (line: string) => {
  return (
    <span>
      {line
        .split(/(\bconst\b|\breturn\b|\bimport\b|\bfrom\b|\bexport\b)/g)
        .map((token, i) => {
          if (/const|return|import|from|export/.test(token)) {
            return (
              <span key={i} className="text-blue-400">
                {token}
              </span>
            );
          } else if (/['"].*['"]/.test(token)) {
            return (
              <span key={i} className="text-green-400">
                {token}
              </span>
            );
          } else if (/\/\/.*/.test(token)) {
            return (
              <span key={i} className="text-gray-500 italic">
                {token}
              </span>
            );
          } else if (/\b([A-Z][A-Za-z0-9]*)\b/.test(token)) {
            return (
              <span key={i} className="text-pink-400">
                {token}
              </span>
            );
          }
          return token;
        })}
    </span>
  );
};

const Hero = () => {
  return (
    <section
      id="home"
      className=" text-white bg-linear-to-r from-[#0077C8]/10 to-[#8BC53F]/10"
    >
      <div className="max-w-7xl mx-auto px-6 relative pt-40 md:pt-10 flex flex-col md:flex-row items-center justify-between ">
        {/* Subtle Background Glow */}
        <motion.div
          className="absolute inset-0 bg-linear-to-r from-[#0077C8]/10 to-[#8BC53F]/10 -z-10 "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        <motion.div
          className="absolute -inset-20 bg-linear-to-r from-[#0077C8]/10 to-[#8BC53F]/10 blur-3xl -z-10"
          animate={{
            opacity: [0.6, 0.8, 0.6],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Left Content */}
        <motion.div
          className="flex-1 space-y-6 text-center md:text-left "
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold leading-tight"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Empower Your <br />
            <span className="bg-linear-to-r from-[#0077C8] to-[#8BC53F] text-transparent bg-clip-text">
              Business Growth
            </span>
          </motion.h1>

          <motion.p
            className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto md:mx-0"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            We help businesses unlock their true potential with data-driven
            solutions, smart design, and next-gen technology.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <a
              href="#contact"
              className="px-6 py-3 text-white font-semibold rounded-full bg-linear-to-r from-[#0077C8] to-[#8BC53F] hover:opacity-90 transition flex items-center justify-center gap-2 shadow-lg shadow-[#0077C8]/20"
            >
              Get Started <ArrowRight size={20} />
            </a>
            <a
              href="#services"
              className="px-6 py-3 font-semibold rounded-full border border-gray-600 text-gray-300 hover:border-[#0077C8] hover:text-[#8BC53F] transition"
            >
              Learn More
            </a>
          </motion.div>
        </motion.div>

        {/* Right Code Animation */}
        <motion.div
          className="flex-1 mt-12 md:mt-32 md:ml-10 flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          <div className="relative w-full max-w-lg bg-[#1E1E1E] rounded-xl overflow-hidden shadow-2xl border border-gray-800">
            {/* Top bar */}
            <div className="flex items-center gap-2 px-4 py-2 bg-[#2D2D2D] border-b border-gray-700">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-4 text-gray-400 text-sm">
                Hero.jsx — VS Code
              </span>
            </div>

            {/* Typing Code Lines */}
            <div className="font-mono text-sm text-gray-200 p-4 space-y-1">
              {codeLines.map((line, index) => (
                <motion.pre
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: 1 + index * 0.2,
                    duration: 0.4,
                  }}
                  className="whitespace-pre-wrap"
                >
                  {highlightCode(line)}
                  {index === codeLines.length - 1 && (
                    <motion.span
                      className="inline-block w-2 h-4 bg-[#8BC53F] ml-1"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </motion.pre>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
