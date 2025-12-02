"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Cpu, Clock, CheckCircle2, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

const performanceData = [
  { epoch: 1, loss: 2.4, accuracy: 45 },
  { epoch: 2, loss: 1.8, accuracy: 58 },
  { epoch: 3, loss: 1.4, accuracy: 68 },
  { epoch: 4, loss: 1.1, accuracy: 75 },
  { epoch: 5, loss: 0.9, accuracy: 82 },
  { epoch: 6, loss: 0.7, accuracy: 87 },
  { epoch: 7, loss: 0.5, accuracy: 91 },
];

const metrics = [
  {
    icon: Cpu,
    label: "GPU Utilization",
    value: 87,
    color: "from-purple-500 to-purple-600",
    unit: "%",
  },
  {
    icon: Clock,
    label: "Training Duration",
    value: 65,
    color: "from-cyan-500 to-cyan-600",
    unit: "min",
    displayValue: "2h 15m",
  },
  {
    icon: CheckCircle2,
    label: "Data Quality Score",
    value: 94,
    color: "from-blue-500 to-blue-600",
    unit: "%",
  },
  {
    icon: TrendingUp,
    label: "Model Accuracy",
    value: 91,
    color: "from-indigo-500 to-indigo-600",
    unit: "%",
  },
];

export default function DashboardPreview() {
  const [animatedValues, setAnimatedValues] = useState(metrics.map(() => 0));

  useEffect(() => {
    const timers = metrics.map((metric, index) => {
      return setTimeout(() => {
        let current = 0;
        const interval = setInterval(() => {
          current += metric.value / 50;
          if (current >= metric.value) {
            current = metric.value;
            clearInterval(interval);
          }
          setAnimatedValues((prev) => {
            const newValues = [...prev];
            newValues[index] = current;
            return newValues;
          });
        }, 20);
      }, index * 200);
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Real-Time Monitoring Dashboard
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Track every metric that matters with actionable insights and beautiful visualizations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6 hover:border-purple-500/50 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-lg bg-gradient-to-br ${metric.color} flex items-center justify-center`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-white">
                          {metric.displayValue || Math.round(animatedValues[index])}
                          {!metric.displayValue && metric.unit}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400">{metric.label}</span>
                      </div>
                      <Progress
                        value={animatedValues[index]}
                        className="h-2 bg-slate-800"
                      />
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Performance Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6 h-full">
              <h3 className="text-xl font-bold text-white mb-6">Model Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis
                    dataKey="epoch"
                    stroke="#94a3b8"
                    label={{ value: "Epoch", position: "insideBottom", offset: -5, fill: "#94a3b8" }}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    label={{ value: "Accuracy (%)", angle: -90, position: "insideLeft", fill: "#94a3b8" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="accuracy"
                    stroke="#8b5cf6"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorAccuracy)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
