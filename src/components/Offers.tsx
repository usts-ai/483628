import { motion } from "framer-motion";
import { offers } from "../data/mockData";

export default function Offers() {
  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-[#F5F5F5] to-white relative overflow-hidden">
      <motion.div
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D2B48C]/10 to-transparent"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16"
        >
          <motion.div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#E2725B]/15 text-[#E2725B] text-sm font-semibold mb-4">
              Offres populaires
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Decouvrez nos{" "}
              <span className="text-[#228B22]">membres</span>
            </h2>
          </motion.div>
          <motion.p
            className="text-gray-600 max-w-md text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Repas maison, aide au jardinage, courses : explorez les offres
            disponibles pres de chez vous.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {offers.map((offer) => (
            <motion.article
              key={offer.name}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              whileHover={{ y: -12 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-xl shadow-gray-200/60 border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <motion.span
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{
                    backgroundColor:
                      offer.role.includes("Offre") ? "#228B22" : "#87CEEB",
                  }}
                >
                  {offer.role}
                </motion.span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-bold text-lg">{offer.name}</h3>
                    <p className="text-white/80 text-sm">{offer.specialty}</p>
                  </div>
                  <motion.div
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/20 backdrop-blur-sm"
                    whileHover={{ scale: 1.1 }}
                  >
                    <svg className="w-4 h-4 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-white text-sm font-semibold">{offer.rating}</span>
                  </motion.div>
                </div>
              </div>
              <div className="p-6">
                <motion.div
                  className="flex items-center justify-between"
                  whileHover={{ x: 5 }}
                >
                  <motion.div>
                    <p className="text-gray-500 text-sm">Offre</p>
                    <p className="font-bold text-gray-900 text-lg">{offer.dish}</p>
                  </motion.div>
                  <motion.span
                    className="text-xl font-bold text-[#E2725B]"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {offer.price}
                  </motion.span>
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-6 py-3 rounded-xl bg-[#228B22] text-white font-semibold transition-shadow hover:shadow-lg hover:shadow-[#228B22]/30"
                >
                  Voir le profil
                </motion.button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
