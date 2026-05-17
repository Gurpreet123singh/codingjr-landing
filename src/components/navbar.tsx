"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <div className="flex items-center gap-2">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-black shadow-lg">
            C
          </div>

          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            CodingJR
          </h1>

        </div>

        <div className="hidden items-center gap-8 md:flex">

          <a
            href="#about"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            About
          </a>

          <a
            href="#programs"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Programs
          </a>

          <a
            href="#testimonials"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Testimonials
          </a>

          <button className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl duration-300">
            Apply Now
          </button>

        </div>
      </div>
    </motion.nav>
  );
}