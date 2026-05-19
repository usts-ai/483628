import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/mockData";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-[#228B22]/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          animate={{ paddingTop: scrolled ? 12 : 20, paddingBottom: scrolled ? 12 : 20 }}
          className="flex items-center justify-between"
        >
          <a href="#accueil" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#228B22] to-[#87CEEB] flex items-center justify-center shadow-lg"
            >
              <span className="text-white font-bold text-lg">GP</span>
            </motion.div>
            <div className="hidden sm:block">
              <span
                className={`font-bold text-lg tracking-tight transition-colors ${
                  scrolled ? "text-[#228B22]" : "text-white"
                }`}
              >
                Generations
              </span>
              <span
                className={`font-bold text-lg tracking-tight transition-colors ${
                  scrolled ? "text-[#E2725B]" : "text-[#87CEEB]"
                }`}
              >
                {" "}
                Partagees
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 group"
              >
                <span
                  className={`text-sm font-medium transition-colors ${
                    scrolled
                      ? "text-gray-700 group-hover:text-[#228B22]"
                      : "text-white/90 group-hover:text-white"
                  }`}
                >
                  {link.label}
                </span>
                <motion.span
                  className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#E2725B] origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </a>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:flex items-center gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                scrolled
                  ? "text-[#228B22] hover:bg-[#228B22]/10"
                  : "text-white hover:bg-white/10"
              }`}
            >
              Connexion
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(34,139,34,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded-full text-sm font-semibold bg-[#E2725B] text-white shadow-lg shadow-[#E2725B]/30"
            >
              Commencer
            </motion.button>
          </motion.div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-xl"
            aria-label="Menu"
          >
            <motion.div className="w-6 flex flex-col gap-1.5">
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className={`block h-0.5 w-full ${scrolled || menuOpen ? "bg-[#228B22]" : "bg-white"}`}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className={`block h-0.5 w-full ${scrolled || menuOpen ? "bg-[#228B22]" : "bg-white"}`}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className={`block h-0.5 w-full ${scrolled || menuOpen ? "bg-[#228B22]" : "bg-white"}`}
              />
            </motion.div>
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-[#228B22]/10 overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-[#228B22]/10 hover:text-[#228B22] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-2 pt-4 mt-2 border-t border-gray-100">
                <button
                  type="button"
                  className="w-full py-3 rounded-xl text-[#228B22] font-semibold border border-[#228B22]/20"
                >
                  Connexion
                </button>
                <button
                  type="button"
                  className="w-full py-3 rounded-xl bg-[#E2725B] text-white font-semibold"
                >
                  Commencer
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
