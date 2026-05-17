"use client";

import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Globe,
  Smartphone,
} from "lucide-react";

const programs = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Master frontend and backend technologies to build scalable modern web applications.",
    duration: "6 Months",
    level: "Beginner to Advanced",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Learn machine learning, AI tools, automation, and modern intelligent systems.",
    duration: "4 Months",
    level: "Intermediate",
  },
  {
    icon: Globe,
    title: "Web Design & UI/UX",
    description:
      "Design beautiful, responsive, and user-friendly digital experiences with modern tools.",
    duration: "3 Months",
    level: "Beginner Friendly",
  },
  {
    icon: Smartphone,
    title: "App Development",
    description:
      "Build high-performance mobile applications using modern frameworks and tools.",
    duration: "5 Months",
    level: "Intermediate",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="px-6 py-24"
    >

      <div className="mx-auto max-w-7xl">

        {/* HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            📚 Our Programs
          </div>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 md:text-5xl">

            Explore Our
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              {" "}
              Career-Focused Programs
            </span>

          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Learn practical skills through hands-on projects,
            mentorship, and industry-relevant curriculum designed
            to prepare you for real careers.
          </p>

        </motion.div>

        {/* CARDS */}

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          {programs.map((program, index) => {
            const Icon = program.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                }}
                className="group rounded-[32px] border border-white/60 bg-white/70 p-8 shadow-lg backdrop-blur-xl transition hover:shadow-2xl"
              >

                <div className="flex items-start justify-between">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg">

                    <Icon size={30} />

                  </div>

                  <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
                    {program.duration}
                  </span>

                </div>

                <h3 className="mt-8 text-2xl font-black text-slate-900">
                  {program.title}
                </h3>

                <p className="mt-4 leading-relaxed text-slate-600">
                  {program.description}
                </p>

                <div className="mt-6 flex items-center justify-between">

                  <div>
                    <p className="text-sm text-slate-400">
                      Level
                    </p>

                    <p className="font-semibold text-slate-700">
                      {program.level}
                    </p>
                  </div>

                  <button className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl duration-300">
                    Learn More
                  </button>

                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}