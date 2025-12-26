import { motion } from "framer-motion";

const integrations = [
  { name: "Salesforce", logo: "SF" },
  { name: "HubSpot", logo: "HS" },
  { name: "Zoho CRM", logo: "ZO" },
  { name: "Pipedrive", logo: "PD" },
  { name: "ServiceTitan", logo: "ST" },
  { name: "Jobber", logo: "JB" },
  { name: "Housecall Pro", logo: "HC" },
  { name: "GoHighLevel", logo: "GHL" },
  { name: "Monday.com", logo: "MN" },
  { name: "Zapier", logo: "ZP" },
];

export const IntegrationsSection = () => {
  return (
    <section className="py-24 relative border-t border-border/50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            Seamless Integrations
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Direct CRM <span className="text-gradient">Integrations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with the tools you already use — no manual data entry required
          </p>
        </motion.div>

        {/* Integration logos grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-4xl mx-auto mb-12">
          {integrations.map((integration, index) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="glass-card p-4 flex flex-col items-center justify-center gap-2 group hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary font-bold text-sm group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors">
                {integration.logo}
              </div>
              <span className="text-xs text-muted-foreground text-center">{integration.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            Two-way sync
          </span>
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            Real-time updates
          </span>
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            Custom field mapping
          </span>
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            API access
          </span>
        </motion.div>
      </div>
    </section>
  );
};
