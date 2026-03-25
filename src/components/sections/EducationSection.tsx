import { motion } from "framer-motion";
import { GraduationCap, Award, ExternalLink, School } from "lucide-react";
import { FadeInUp } from "@/components/animations/MotionWrapper";

const certifications = [
  {
    name: "Think Design Prototype using Figma (Jun'25 – Jul'25)",
    url: "https://drive.google.com/file/d/1tOCu7uD4dBV1Y9EMrjh-cUG9g4R1g1kp/view",
  },
  {
    name: "NPTEL Cloud Computing (Jul'25 – Nov'25)",
    url: "https://drive.google.com/file/d/1ySiNXhbhilGhjv810Z5c41yOi54AeF9n/view",
  },
  {
    name: "Oracle Analytics Cloud 2025 Certified Professional (Aug'25 – Sept'25)",
    url: "https://drive.google.com/file/d/1KmoX-QwosMBqokEbwnJUDIVJLa-FxfkU/view",
  },
];

export const EducationSection = () => {
  return (
    <section className="py-12 relative">
      <div className="container mx-auto px-4 md:px-8 relative z-10 w-full max-w-5xl">
        
        {/* Education Header */}
        <FadeInUp>
          <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="text-primary">03.75</span>
            Education & Certifications
          </h2>
        </FadeInUp>

        <div className="flex flex-col gap-8">
          
          {/* Degree Card - LPU */}
          <FadeInUp delay={0.1}>
            <div className="glass rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 relative overflow-hidden border border-border/50 group card-hover">
              <div className="p-4 rounded-2xl shrink-0 bg-primary/10">
                <GraduationCap size={32} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-1">
                  Lovely Professional University
                </h3>
                <p className="text-muted-foreground text-sm font-medium mb-1">
                  B.Tech Computer Science & Engineering — Phagwara, Punjab
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-primary mt-3">
                  <span className="px-2 py-1 bg-primary/10 rounded-md">CGPA: 8.15</span>
                  <span className="px-2 py-1 bg-primary/10 rounded-md">Aug 2023 – Present</span>
                </div>
              </div>
            </div>
          </FadeInUp>


          {/* Certifications Container */}
          <div>
            <FadeInUp delay={0.25}>
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Award size={20} className="text-secondary" />
                Certifications
              </h3>
            </FadeInUp>

            <div className="flex flex-wrap gap-4">
              {certifications.map((cert, index) => (
                <FadeInUp key={index} delay={0.3 + index * 0.1}>
                  <motion.a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-secondary/30 bg-secondary/10 text-secondary text-sm font-medium rounded-full cursor-pointer hover:bg-secondary/20 transition-colors"
                    whileHover={{ scale: 1.05, y: -2, boxShadow: "0 0 15px hsl(var(--secondary)/0.5)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    {cert.name}
                    <ExternalLink size={14} />
                  </motion.a>
                </FadeInUp>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
