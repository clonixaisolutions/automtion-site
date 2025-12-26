import { motion } from "framer-motion";
import { Home, Thermometer, Droplets, Sun, Sparkles, TreeDeciduous, FileCheck, Building2, Hammer, Zap, PaintBucket, ShieldCheck, Car, Stethoscope, HeartPulse } from "lucide-react";

const industries = [
  { icon: Home, name: "Roofing" },
  { icon: Thermometer, name: "HVAC" },
  { icon: Droplets, name: "Plumbing" },
  { icon: Sun, name: "Solar" },
  { icon: Sparkles, name: "Cleaning" },
  { icon: TreeDeciduous, name: "Landscaping" },
  { icon: FileCheck, name: "Public Adjusters" },
  { icon: Building2, name: "Real Estate" },
  { icon: Hammer, name: "General Contractors" },
  { icon: Zap, name: "Electricians" },
  { icon: PaintBucket, name: "Painting" },
  { icon: ShieldCheck, name: "Pest Control" },
  { icon: Car, name: "Auto Services" },
  { icon: Stethoscope, name: "Medical Practices" },
  { icon: HeartPulse, name: "Home Healthcare" },
];

export const IndustriesSection = () => {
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
            Industries We <span className="text-gradient">Serve</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized AI solutions for home service professionals
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 max-w-5xl mx-auto">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card p-6 text-center group hover:border-primary/40 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-3 group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors">
                <industry.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm font-medium">{industry.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
