import { motion } from "framer-motion";

const cities = [
  "Geneva", "Dubai", "Singapore", "London", "Houston",
  "Shanghai", "Mumbai", "São Paulo", "Lagos", "Sydney",
  "Hong Kong", "Zurich",
];

const GlobalPresenceSection = () => {
  return (
    <section className="relative z-10 py-32 px-6">
      <div className="container mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl md:text-4xl font-light text-center mb-20 tracking-wide text-foreground"
        >
          Global Presence
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-10 gap-x-6">
          {cities.map((city, i) => (
            <motion.div
              key={city}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <span className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors cursor-default">
                {city}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalPresenceSection;
