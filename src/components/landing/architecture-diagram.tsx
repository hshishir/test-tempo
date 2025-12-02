"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Database, Shuffle, Sparkles, Cpu, Rocket } from "lucide-react";

const stages = [
  {
    id: "ingestion",
    icon: Database,
    title: "Data Ingestion",
    description: "Seamlessly ingest data from diverse sources including databases, APIs, and file systems.",
    color: "from-purple-500 to-purple-600",
    position: { x: 0, y: 0 },
  },
  {
    id: "transformation",
    icon: Shuffle,
    title: "Transformation",
    description: "Automatically chunk and transform your domain-specific data for optimal training.",
    color: "from-cyan-500 to-cyan-600",
    position: { x: 1, y: 0 },
  },
  {
    id: "synthetic",
    icon: Sparkles,
    title: "Synthetic Data Generation",
    description: "Generate high-quality synthetic datasets to enhance model training and performance.",
    color: "from-blue-500 to-blue-600",
    position: { x: 2, y: 0 },
  },
  {
    id: "finetuning",
    icon: Cpu,
    title: "Fine-Tuning",
    description: "Hardware-optimized fine-tuning with real-time monitoring and performance insights.",
    color: "from-indigo-500 to-indigo-600",
    position: { x: 3, y: 0 },
  },
  {
    id: "deployment",
    icon: Rocket,
    title: "Deployment",
    description: "Deploy your customized model with one click to production-ready endpoints.",
    color: "from-violet-500 to-violet-600",
    position: { x: 4, y: 0 },
  },
];

export default function ArchitectureDiagram() {
  const [hoveredStage, setHoveredStage] = useState<string | null>(null);

  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            End-to-End Automated Workflow
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            From data ingestion to deployment, our platform handles every step with precision and ease
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection lines */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-500 via-blue-500 via-indigo-500 to-violet-500 opacity-30 hidden lg:block" />

          {/* Stage cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const isHovered = hoveredStage === stage.id;

              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  onHoverStart={() => setHoveredStage(stage.id)}
                  onHoverEnd={() => setHoveredStage(null)}
                  className="relative"
                >
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.05 : 1,
                      y: isHovered ? -8 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className={`relative bg-slate-900/50 backdrop-blur-xl border ${
                      isHovered ? "border-purple-500/50" : "border-slate-800"
                    } rounded-xl p-6 h-full cursor-pointer transition-all`}
                  >
                    {/* Icon */}
                    <div
                      className={`w-16 h-16 rounded-lg bg-gradient-to-br ${stage.color} flex items-center justify-center mb-4 mx-auto`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white text-center mb-2">
                      {stage.title}
                    </h3>

                    {/* Description - shown on hover */}
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        height: isHovered ? "auto" : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-slate-400 text-center">
                        {stage.description}
                      </p>
                    </motion.div>

                    {/* Step number */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
