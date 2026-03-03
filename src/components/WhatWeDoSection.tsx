import { motion } from "framer-motion";

const services = [
  { title: "Montfort Trading", tagline: "Global commodity trading across energy, metals, and agricultural markets" },
  { title: "Montfort Capital", tagline: "Strategic asset investments and portfolio management solutions" },
  { title: "Montfort Maritime", tagline: "Integrated shipping and maritime logistics services worldwide" },
  { title: "Fort Energy", tagline: "Sustainable energy sourcing and distribution for the future" },
];

const WhatWeDoSection = () => {
  return (
    <section id="trading" className="relative z-10 py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl md:text-4xl font-light text-center mb-20 tracking-wide text-foreground"
        >
          What We Do
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group p-10 bg-card/60 backdrop-blur-sm border border-border/50 hover:bg-card/80 transition-all duration-500"
            >
              <h3 className="font-display text-xl md:text-2xl font-light mb-4 text-foreground tracking-wide">
                {service.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed tracking-wide">
                {service.tagline}
              </p>
              <div className="mt-6 w-8 h-px bg-primary/30 group-hover:w-16 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
