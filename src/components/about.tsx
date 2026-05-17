"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Laptop,
  Users,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Industry Focused Learning",
    description:
      "Curriculum designed with real-world industry standards and modern technologies.",
  },
  {
    icon: Laptop,
    title: "Hands-on Projects",
    description:
      "Build practical projects that strengthen your portfolio and technical confidence.",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description:
      "Learn directly from experienced mentors working in top tech companies.",
  },
  {
    icon: Sparkles,
    title: "Career Growth",
    description:
      "Get career guidance, interview preparation, and placement support.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="px-6 py-24"
    >

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700">
            🎓 About CodingJR
          </div>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 md:text-5xl">

            Empowering Students
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              {" "}
              Through Modern Education
            </span>

          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            CodingJR helps students build practical skills in
            technology through interactive learning, real projects,
            expert mentorship, and career-focused training programs.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Our mission is to make high-quality tech education
            accessible, engaging, and aligned with the future of work.
          </p>

          <button className="mt-8 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl">
            Learn More
          </button>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2"
        >

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                }}
                className="rounded-[28px] border border-white/60 bg-white/70 p-6 shadow-lg backdrop-blur-xl transition hover:shadow-2xl"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg">

                  <Icon size={26} />

                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 leading-relaxed text-slate-500">
                  {item.description}
                </p>

              </motion.div>
            );
          })}

        </motion.div>

      </div>
    </section>
  );
}