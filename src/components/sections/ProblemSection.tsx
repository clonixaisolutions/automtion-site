import { motion } from "framer-motion";
import { PhoneOff, Clock, FileText, TrendingDown, Zap } from "lucide-react";

const painPoints = [
  {
    icon: PhoneOff,
    title: "Missed calls = lost jobs",
    description: "Every unanswered call is money walking away",
  },
  {
    icon: Clock,
    title: "Slow follow-ups kill conversions",
    description: "Leads go cold within minutes, not hours",
  },
  {
    icon: FileText,
    title: "Admin work wastes owner time",
    description: "You should be growing, not doing paperwork",
  },
  {
    icon: TrendingDown,
    title: "No systems to scale operations",
    description: "Growth hits a ceiling without automation",
  },
  {
    icon: Zap,
    title: "Leads go cold within minutes",
    description: "Speed to lead determines who wins the job",
  },
];

export const ProblemSection = () => {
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
            Home Service Businesses Are{" "}
            <span className="text-destructive">Losing Leads</span> Every Day
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            While you're on the job, your business is bleeding opportunities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 group hover:border-destructive/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                <point.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{point.title}</h3>
              <p className="text-muted-foreground text-sm">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
