import { motion } from "framer-motion";

const csrItems = [
  {
    title: "Equality",
    text: "We champion diversity and inclusion across our workforce, ensuring equal opportunities and representation at every level of the organisation.",
  },
  {
    title: "Community Initiatives",
    text: "From local partnerships to global outreach programmes, we invest in the communities that support our operations and contribute to lasting positive change.",
  },
  {
    title: "Empowerment",
    text: "Through mentorship, training, and capacity-building initiatives, we equip individuals with the skills and knowledge to build brighter futures.",
  },
];

const CSRSection = () => {
  return (
    <section className="relative z-10 py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl md:text-4xl font-light text-center mb-20 tracking-wide text-foreground"
        >
          Corporate Social Responsibility
        </motion.h2>

        <div className="space-y-16">
          {csrItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-2xl mx-auto text-center"
            >
              <h3 className="font-display text-xl font-light mb-4 text-foreground tracking-wide">
                {item.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {item.text}
              </p>
              <div className="mt-6 w-12 h-px bg-border mx-auto" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CSRSection;
