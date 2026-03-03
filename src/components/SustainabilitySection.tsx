import { motion } from "framer-motion";

const pillars = [
  {
    title: "Environmental Focus",
    text: "We are committed to reducing our carbon footprint across all operations, investing in cleaner technologies and sustainable resource management to protect the planet for future generations.",
  },
  {
    title: "Social Impact",
    text: "Our initiatives empower local communities through education, health programmes, and economic development. We believe in creating shared value wherever we operate.",
  },
  {
    title: "Governance",
    text: "Transparency, accountability, and ethical practices form the foundation of our corporate governance. We uphold the highest standards in every market we serve.",
  },
];

const SustainabilitySection = () => {
  return (
    <section id="esg" className="relative z-10 py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl md:text-4xl font-light text-center mb-20 tracking-wide text-foreground"
        >
          Sustainability
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="text-center"
            >
              <h3 className="font-display text-xl font-light mb-6 text-foreground tracking-wide">
                {pillar.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
