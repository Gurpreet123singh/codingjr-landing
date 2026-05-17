"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-20 text-center text-white shadow-2xl md:px-16"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">
          Join CodingJR Today
        </p>

        <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
          Build Your Future
          <br />
          In Technology
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
          Learn directly from industry experts, work on real-world
          projects, and gain the skills needed to launch your tech career.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <button className="rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105">
            Apply Now
          </button>

          <button className="rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:scale-105 hover:bg-white/20">
            Explore Courses
          </button>
        </div>
      </motion.div>
    </section>
  );
}