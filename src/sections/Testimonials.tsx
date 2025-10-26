import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Jane Doe",
    role: "CEO, TechCorp",
    message:
      "The team delivered our project on time with exceptional quality. Their expertise in AI and design is top-notch!",
  },
  {
    name: "John Smith",
    role: "Product Manager, InnovateX",
    message:
      "We’ve seen incredible growth thanks to their solutions. Their support and guidance made a huge difference.",
  },
  {
    name: "Alice Johnson",
    role: "CTO, NextGen Solutions",
    message:
      "Highly professional and innovative. The team helped us automate workflows and improve customer experience significantly.",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center md:text-left">
        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          What Our Clients Say
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-gray-600 text-lg md:text-xl mb-12 max-w-3xl"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          We value our clients and their feedback. Here’s what they have to say
          about working with us.
        </motion.p>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition cursor-pointer flex flex-col justify-between"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-[#8BC53F]" size={16} />
                ))}
              </div>

              {/* Message */}
              <p className="text-gray-500 text-sm md:text-base mb-4">
                {t.message}
              </p>

              {/* Client Info */}
              <div>
                <h3 className="text-gray-900 font-semibold">{t.name}</h3>
                <span className="text-gray-400 text-sm">{t.role}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
