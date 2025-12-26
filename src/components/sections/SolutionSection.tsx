import { motion } from "framer-motion";
import { MessageSquare, Phone, Workflow, Sparkles } from "lucide-react";

const solutions = [
  {
    icon: MessageSquare,
    title: "AI Chatbots",
    description: "Website & WhatsApp lead capture with instant replies, booking & FAQs — 24/7",
    features: ["Instant lead qualification", "Smart appointment booking", "Multi-platform support"],
  },
  {
    icon: Phone,
    title: "AI Voice Calling Agents",
    description: "Answer missed calls, qualify leads & book appointments — sounding natural & human",
    features: ["Natural conversations", "Lead qualification", "Automatic scheduling"],
  },
  {
    icon: Workflow,
    title: "Smart Automations",
    description: "CRM updates, SMS, email & follow-ups, lead routing & pipelines — all automated",
    features: ["CRM integration", "Automated follow-ups", "Smart lead routing"],
  },
  {
    icon: Sparkles,
    title: "Custom AI Solutions",
    description: "Tailored automations for your specific business with integrations to existing tools",
    features: ["Custom workflows", "Tool integrations", "Scalable systems"],
  },
];

export const SolutionSection = () => {
  return (
    <section className="py-24 relative section-gradient">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Clonix Automates What Humans{" "}
            <span className="text-gradient">Can't Do 24/7</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Deploy AI systems that work around the clock, capturing every opportunity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 group hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors">
                <solution.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{solution.title}</h3>
              <p className="text-muted-foreground mb-6">{solution.description}</p>
              <ul className="space-y-2">
                {solution.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
