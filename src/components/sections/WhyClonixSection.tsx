import { motion } from "framer-motion";
import { Wrench, Brain, TrendingUp, Users, Zap, Shield } from "lucide-react";

const valueProps = [
  {
    icon: Wrench,
    title: "Done-for-you setup",
    description: "We handle everything from strategy to implementation",
  },
  {
    icon: Brain,
    title: "No tech knowledge needed",
    description: "Focus on your business while we handle the tech",
  },
  {
    icon: TrendingUp,
    title: "ROI-focused automations",
    description: "Every system is designed to increase revenue",
  },
  {
    icon: Users,
    title: "Human-like AI agents",
    description: "Your customers won't know they're talking to AI",
  },
  {
    icon: Zap,
    title: "Fast deployment (7–14 days)",
    description: "From audit to live in under two weeks",
  },
  {
    icon: Shield,
    title: "Enterprise-grade reliability",
    description: "99.9% uptime with 24/7 monitoring",
  },
];

export const WhyClonixSection = () => {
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
            Built for Home Service Businesses —{" "}
            <span className="text-gradient">Not Generic AI</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We understand your industry and build solutions that actually work
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {valueProps.map((prop, index) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-card p-6 group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <prop.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{prop.title}</h3>
              <p className="text-muted-foreground text-sm">{prop.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
