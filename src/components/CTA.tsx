import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="contact"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2.5rem] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=80"
            alt="Repas partage"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#228B22]/95 via-[#228B22]/85 to-[#87CEEB]/80" />

          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                "radial-gradient(circle at 20% 50%, rgba(226,114,91,0.3) 0%, transparent 50%)",
                "radial-gradient(circle at 80% 50%, rgba(135,206,235,0.3) 0%, transparent 50%)",
                "radial-gradient(circle at 20% 50%, rgba(226,114,91,0.3) 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          <motion.div className="relative z-10 px-8 py-16 sm:px-16 sm:py-24 text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 mb-8"
            >
              <span className="text-white text-sm font-medium">
                Application iOS et Android bientot disponible
              </span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-3xl mx-auto leading-tight">
              Pret a rejoindre la communaute{" "}
              <span className="text-[#D2B48C]">Generations Partagees</span> ?
            </h2>

            <p className="text-lg text-white/85 max-w-2xl mx-auto mb-10">
              Inscrivez-vous gratuitement et commencez a partager des moments
              precieux avec votre communaute locale.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 60px rgba(255,255,255,0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-4 rounded-full bg-white text-[#228B22] font-bold text-lg shadow-2xl"
              >
                Creer mon compte
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-4 rounded-full bg-transparent border-2 border-white text-white font-bold text-lg"
              >
                Telecharger l&apos;app
              </motion.button>
            </motion.div>

            <motion.div
              className="mt-12 flex flex-wrap justify-center gap-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              {[
                { label: "Gratuit", sub: "Inscription" },
                { label: "Securise", sub: "Paiements" },
                { label: "Local", sub: "Communaute" },
              ].map((badge) => (
                <motion.div
                  key={badge.label}
                  whileHover={{ y: -4 }}
                  className="text-center"
                >
                  <p className="text-2xl font-bold text-white">{badge.label}</p>
                  <p className="text-white/60 text-sm">{badge.sub}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
