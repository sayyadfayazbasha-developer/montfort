import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import himalayaHero from "@/assets/himalaya-hero.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Himalaya background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={himalayaHero}
          alt="Himalayan mountains surrounded by clouds"
          className="w-full h-full object-cover"
        />
        {/* Bottom fog fade into rest of page */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 50%, hsl(210 25% 96%) 95%)",
          }}
        />
        {/* Subtle center vignette for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, hsl(210 20% 15% / 0.25) 0%, transparent 70%)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-center max-w-4xl relative z-10"
      >
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-wide text-white drop-shadow-lg">
          Montfort is a global commodity trading and asset investment company
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-16 flex flex-col items-center gap-3 z-10"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase text-white/70">
          Scroll down to discover
        </span>
        <ChevronDown className="animate-scroll-cue text-white/70" size={20} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
