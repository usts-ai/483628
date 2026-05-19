import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const words = ["Connecter", "les", "generations", "par", "le", "partage"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <motion.div style={{ y: yBg, scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1920&q=80"
          alt="Partage intergenerationnel"
          className="w-full h-full object-cover"
        />
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 bg-gradient-to-br from-[#228B22]/90 via-[#228B22]/70 to-[#87CEEB]/60"
        />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10"
            style={{
              width: 80 + i * 40,
              height: 80 + i * 40,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#E2725B] animate-pulse" />
          <span className="text-white/90 text-sm font-medium">
            Plateforme intergenerationnelle
          </span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          {words.map((word, i) => (
            <motion.span
              key={word + i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.4 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block mr-3 sm:mr-4 ${
                word === "generations"
                  ? "text-[#87CEEB]"
                  : word === "partage"
                  ? "text-[#E2725B]"
                  : ""
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-lg sm:text-xl text-white/85 max-w-2xl mb-10 leading-relaxed"
        >
          Rejoignez une communaute qui rapproche jeunes actifs et seniors
          autour de repas faits maison et de petits services du quotidien.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.a
            href="#comment"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(226,114,91,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#E2725B] text-white font-semibold text-lg shadow-xl"
          >
            Decouvrir la plateforme
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
          <motion.a
            href="#fonctionnalites"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white font-semibold text-lg"
          >
            Voir les fonctionnalites
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
        >
          {[
            { n: "2 400+", l: "Membres" },
            { n: "8 500+", l: "Repas" },
            { n: "12 000+", l: "Services" },
            { n: "4.9/5", l: "Satisfaction" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 + i * 0.1 }}
              className="text-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15"
            >
              <motion.div
                className="text-2xl sm:text-3xl font-bold text-white"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              >
                {s.n}
              </motion.div>
              <motion.div className="text-sm text-white/70 mt-1">{s.l}</motion.div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
