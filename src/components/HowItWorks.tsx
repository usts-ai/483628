import { motion } from "framer-motion";
import { steps } from "../data/mockData";

export default function HowItWorks() {
  return (
    <section id="comment" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#87CEEB]/30 text-[#228B22] text-sm font-semibold mb-4">
            Comment ca marche
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Trois etapes pour{" "}
            <span className="bg-gradient-to-r from-[#228B22] to-[#87CEEB] bg-clip-text text-transparent">
              commencer
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Inscription, exploration et connexion : un parcours fluide concu
            pour rapprocher les generations en toute simplicite.
          </p>
        </motion.div>

        <motion.div
          className="hidden lg:block absolute left-1/2 top-[280px] w-px h-[calc(100%-400px)] bg-gradient-to-b from-[#228B22] via-[#87CEEB] to-[#E2725B]"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ originY: 0 }}
        />

        <motion.div className="space-y-16 lg:space-y-32">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-8 lg:gap-16`}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex-1 relative group"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#228B22]/10">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-64 sm:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#228B22]/60 to-transparent" />
                  <motion.span
                    className="absolute top-6 left-6 text-6xl font-black text-white/30"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    {step.number}
                  </motion.span>
                </div>
                <motion.div
                  className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl -z-10"
                  style={{
                    background:
                      index === 0
                        ? "#228B22"
                        : index === 1
                        ? "#87CEEB"
                        : "#E2725B",
                    opacity: 0.3,
                  }}
                  animate={{ rotate: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </motion.div>

              <div className="flex-1 text-center lg:text-left">
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl text-white text-2xl font-bold mb-6"
                  style={{
                    background:
                      index === 0
                        ? "#228B22"
                        : index === 1
                        ? "#87CEEB"
                        : "#E2725B",
                  }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {step.number}
                </motion.div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-md mx-auto lg:mx-0">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
