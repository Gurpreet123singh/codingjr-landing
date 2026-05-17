"use client";

import { motion } from "framer-motion";
import {
  Code2,
  MonitorSmartphone,
  BrainCircuit,
  Laptop2,
  Users,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Project Based Learning",
    description:
      "Build real-world applications and gain hands-on experience with industry-level projects.",
  },
  {
    icon: BrainCircuit,
    title: "AI Powered Curriculum",
    description:
      "Learn modern technologies including AI tools, automation, and advanced development practices.",
  },
  {
    icon: MonitorSmartphone,
    title: "Modern Tech Stack",
    description:
      "Master React, Next.js, Tailwind CSS, Node.js, and cloud deployment workflows.",
  },
  {
    icon: Laptop2,
    title: "Flexible Online Learning",
    description:
      "Access classes and resources anytime with fully online interactive learning modules.",
  },
  {
    icon: Users,
    title: "Industry Mentors",
    description:
      "Get guidance directly from experienced developers and working professionals.",
  },
  {
    icon: Rocket,
    title: "Career Acceleration",
    description:
      "Resume reviews, mock interviews, and placement guidance to help launch your career.",
  },
];

export default function Features() {
  return (
    <section className="px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Why Choose Us
          </p>

          <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">
            Everything You Need
            <br />
            To Build Your Tech Career
          </h2>

        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="rounded-[30px] border border-white/50 bg-white/70 p-8 shadow-lg backdrop-blur-xl transition hover:shadow-2xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">

                  <Icon size={30} />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-relaxed text-slate-600">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}