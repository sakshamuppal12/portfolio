import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { NeuralNetworkBackground } from "@/components/animations/NeuralNetworkBackground";
import { TerminalStatCard } from "@/components/animations/TerminalStatCard";
import { TopTicker } from "@/components/animations/TopTicker";

export const HeroSection = () => {
  const typingText = useTypingEffect();

  const handleScrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
    }
  };

  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center relative pt-32 pb-10 overflow-hidden">
      {/* Neural Network Interactive Background */}
      <NeuralNetworkBackground />

      <div className="absolute top-[80px] left-0 w-full z-40">
        <TopTicker />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (Text Content) */}
          <div className="lg:col-span-7 xl:col-span-8 order-2 lg:order-1 flex flex-col justify-center">
            {/* Greeting */}
            <motion.p
              className="text-primary text-lg font-medium mb-2 tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Hello, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              className="text-5xl md:text-7xl font-extrabold mb-4 gradient-text-light leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Saksham Uppal
            </motion.h1>

            {/* Typing Effect */}
            <motion.div
              className="text-3xl md:text-4xl font-bold mb-6 min-h-[3rem] md:min-h-[3.5rem] flex items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="gradient-text">{typingText}</span>
              <motion.span
                className="text-primary ml-1"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                |
              </motion.span>
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              B.Tech Computer Science & Engineering at LPU with expertise in full-stack development and machine learning. I build scalable web applications and ML models—from loan prediction systems to delivery analytics. Passionate about solving real-world problems with data-driven solutions.
            </motion.p>

            {/* Key Metrics */}
            <motion.div
              className="flex flex-nowrap md:flex-wrap gap-4 md:gap-6 mb-10 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              <div className="snap-center shrink-0 min-w-[75vw] md:min-w-0">
                <TerminalStatCard
                  finalText="100+"
                  label="DSA Problems"
                  colorClass="text-primary"
                  delayMs={600}
                />
              </div>
              <div className="snap-center shrink-0 min-w-[75vw] md:min-w-0">
                <TerminalStatCard
                  finalText="Full-Stack"
                  label="Developer"
                  colorClass="text-secondary"
                  delayMs={800}
                />
              </div>
              <div className="snap-center shrink-0 min-w-[75vw] md:min-w-0">
                <TerminalStatCard
                  finalText="ML & Data"
                  label="Core Focus"
                  colorClass="text-accent"
                  delayMs={1000}
                />
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.button
                onClick={handleScrollToContact}
                className="btn-gradient px-8 py-4 text-primary-foreground flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get In Touch
                <ArrowRight size={18} />
              </motion.button>
              <motion.button
                onClick={handleScrollToProjects}
                className="btn-outline-gradient px-8 py-4 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Projects
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column (Profile Photo) */}
          <div className="lg:col-span-5 xl:col-span-4 order-1 lg:order-2 flex justify-center lg:justify-end mt-10 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
              className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-full lg:max-w-[300px] aspect-square group mx-auto"
            >
              {/* Animated Glow Effect Behind Image */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition duration-1000 group-hover:duration-200" />
              
              {/* Outer Decorative Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/30 group-hover:border-primary/60 transition-colors duration-500 scale-105" />
              
              {/* Image Container with Border Gradient */}
              <div className="relative h-full w-full rounded-full p-[3px] bg-gradient-to-br from-primary via-background to-secondary">
                <div className="absolute inset-0 bg-background rounded-full m-[1px]" />
                <div className="relative h-full w-full rounded-full overflow-hidden bg-background">
                  <img
                    src="/profile.jpg"
                    alt="Saksham Uppal Profile Photo"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                    style={{ imageRendering: "crisp-edges" }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = "/placeholder.svg";
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="text-muted-foreground cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          onClick={handleScrollToProjects}
        >
          <ChevronDown size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
};
