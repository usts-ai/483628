import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "../data/mockData";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="temoignages"
      className="py-24 sm:py-32 bg-[#228B22] relative overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=80")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <div className="absolute inset-0 bg-[#228B22]/95" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-semibold mb-4">
            Temoignages
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ils ont vecu l&apos;experience
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Des histoires vraies de connexion humaine entre les generations.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/20"
            >
              <svg
                className="w-12 h-12 text-[#E2725B] mb-6 opacity-80"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h3.983v10H0z" />
              </svg>
              <p className="text-xl sm:text-2xl text-white leading-relaxed mb-8 font-light italic">
                {testimonials[active].quote}
              </p>
              <div className="flex items-center gap-4">
                <motion.img
                  src={testimonials[active].avatar}
                  alt={testimonials[active].author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#87CEEB]"
                  whileHover={{ scale: 1.1 }}
                />
                <div>
                  <p className="text-white font-bold text-lg">
                    {testimonials[active].author}
                  </p>
                  <p className="text-white/60">{testimonials[active].location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-10 bg-[#E2725B]" : "w-2 bg-white/40"
                }`}
                whileHover={{ scale: 1.2 }}
                aria-label={`Temoignage ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <motion.div
          className="grid sm:grid-cols-3 gap-6 mt-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {testimonials.map((t, i) => (
            <motion.button
              key={t.author}
              type="button"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.03 }}
              className={`text-left p-4 rounded-2xl border transition-all ${
                i === active
                  ? "bg-white/20 border-white/40"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <img
                src={t.avatar}
                alt={t.author}
                className="w-10 h-10 rounded-full object-cover mb-3"
              />
              <p className="text-white font-semibold text-sm">{t.author}</p>
              <p className="text-white/50 text-xs mt-1 line-clamp-2">{t.quote}</p>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
