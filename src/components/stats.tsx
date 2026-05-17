"use client";

import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  Briefcase,
  Award,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "10K+",
    label: "Students Enrolled",
  },
  {
    icon: BookOpen,
    number: "25+",
    label: "Industry Programs",
  },
  {
    icon: Briefcase,
    number: "500+",
    label: "Career Placements",
  },
  {
    icon: Award,
    number: "95%",
    label: "Student Satisfaction",
  },
];

export default function Stats() {
  return (
    <section className="px-6 py-20">

      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                }}
                className="group rounded-[28px] border border-white/60 bg-white/70 p-8 shadow-lg backdrop-blur-xl transition hover:shadow-2xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg">

                  <Icon size={30} />

                </div>

                <h3 className="mt-6 text-4xl font-black text-slate-900">
                  {item.number}
                </h3>

                <p className="mt-2 text-slate-500">
                  {item.label}
                </p>

              </motion.div>
            );
          })}

        </motion.div>
      </div>
    </section>
  );
}