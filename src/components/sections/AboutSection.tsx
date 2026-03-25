import { motion } from "framer-motion";
import { MapPin, Brain, Code2, Rocket } from "lucide-react";
import { FadeInUp, FadeInLeft } from "@/components/animations/MotionWrapper";
import { Timeline } from "@/components/animations/Timeline";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, transparent 0%, hsl(0 0% 10% / 0.3) 100%)",
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <FadeInLeft>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
            <span className="section-number">01.</span>
            About Me
          </h2>
        </FadeInLeft>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Timeline */}
          <div className="md:col-span-5 hidden md:block">
            <Timeline />
          </div>

          {/* Right Column: Text Content */}
          <div className="md:col-span-7 space-y-8">
            {/* Mobile Timeline (Shows on small screens only) */}
            <div className="md:hidden mb-12">
               <Timeline />
            </div>

            <FadeInUp delay={0.1}>
              <div className="glass p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Rocket size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Mission & Impact</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  I'm a versatile engineer focused on building <span className="text-primary font-semibold">full-stack applications and ML systems</span> that create measurable impact. Currently pursuing my B.Tech CS at LPU, I bridge the gap between modern web development and data-driven machine learning solutions.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <div className="glass p-6 rounded-2xl border border-secondary/20 hover:border-secondary/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                    <Brain size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Technical Approach</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  My workflow relies on React.js and Node.js for web development, Python and Flask for backend services, and Scikit-learn for machine learning. I build end-to-end applications from interactive dashboards to prediction systems with data visualization.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.3}>
              <div className="glass p-6 rounded-2xl border border-accent/20 hover:border-accent/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent">
                    <Code2 size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Core Values</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Clean architecture, continuous iteration, and solving real-world problems. Whether building CRM systems, analyzing delivery data, or tuning ML models, I prioritize maintainable code and collaborative teamwork.
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.4}>
              <motion.div
                className="inline-flex items-center gap-3 text-muted-foreground px-4 py-2 rounded-full border border-border/50 bg-background/50 backdrop-blur-sm"
                whileHover={{ x: 5, backgroundColor: "hsl(var(--secondary) / 0.1)" }}
                transition={{ duration: 0.2 }}
              >
                <MapPin className="text-secondary" size={18} />
                <span className="text-sm font-medium">Based in Punjab, India • Open to opportunities</span>
              </motion.div>
            </FadeInUp>
          </div>
        </div>
      </div>
    </section>
  );
};
