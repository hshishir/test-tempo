"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Zap, Palette, Activity, Layers } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Automated Workflows",
    description: "Seamlessly ingest, transform, and chunk domain-specific data from diverse sources with zero manual intervention.",
    color: "from-purple-500 to-purple-600",
    highlights: ["Data Ingestion", "Auto-Transformation", "Smart Chunking"],
  },
  {
    icon: Palette,
    title: "Intuitive UI",
    description: "Empower users without ML expertise to fine-tune and deploy customized models through a rich, user-friendly interface.",
    color: "from-cyan-500 to-cyan-600",
    highlights: ["No-Code Platform", "Step-by-Step Guidance", "Visual Workflows"],
  },
  {
    icon: Activity,
    title: "Real-Time Monitoring",
    description: "Actionable insights into hardware utilization, training duration, and data quality at every stage of the process.",
    color: "from-blue-500 to-blue-600",
    highlights: ["Live Metrics", "Performance Tracking", "Quality Assurance"],
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    description: "Built for businesses of all sizes, leveraging state-of-the-art cloud and GPU acceleration for efficient fine-tuning.",
    color: "from-indigo-500 to-indigo-600",
    highlights: ["Cloud-Native", "GPU Optimized", "Enterprise Ready"],
  },
];

export default function FeatureCards() {
  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose KloudStak.ai?
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Four powerful pillars that make LLM customization accessible to everyone
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group"
              >
                <Card className="bg-slate-950/50 backdrop-blur-xl border-slate-800 hover:border-purple-500/50 p-8 h-full transition-all duration-300">
                  <div className="flex items-start gap-6">
                    <div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 mb-4 leading-relaxed">
                        {feature.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {feature.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-slate-300"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
