import { motion } from "framer-motion";
import { Search, Wrench, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Free Automation Audit",
    description: "We analyze your current workflow, identify leaks, and map out opportunities for AI automation.",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Build & Integrate",
    description: "We deploy custom AI systems into your business, integrating with your existing tools and processes.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Scale on Autopilot",
    description: "More booked jobs, less manual work. Your business runs 24/7 while you focus on what matters.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From audit to autopilot in three simple steps
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connection line */}
            <div className="absolute left-[39px] top-24 bottom-24 w-px bg-gradient-to-b from-primary via-secondary to-primary hidden md:block" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex gap-8 items-start"
                >
                  {/* Step number with icon */}
                  <div className="relative flex-shrink-0">
                    <div className="w-20 h-20 rounded-2xl gradient-border bg-card flex items-center justify-center glow-primary">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-primary-foreground">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-3">
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-lg">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
