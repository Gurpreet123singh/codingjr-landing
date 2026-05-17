"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-28">
      
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
            🚀 Future Ready Tech Education
          </div>

          <h1 className="mt-6 text-5xl font-black leading-tight text-slate-900 md:text-7xl">

            Learn Modern

            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              {" "}
              Tech Skills
            </span>

            <br />

            With Real Mentors

          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            Join industry-driven programs designed to help students
            build real-world projects, gain practical experience,
            and launch successful careers in technology.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl">
              Start Learning
            </button>

            <button className="rounded-full border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600">
              Explore Programs
            </button>

          </div>

          <div className="mt-10 flex flex-wrap gap-10">

            <div>
              <h3 className="text-3xl font-black text-slate-900">
                10K+
              </h3>

              <p className="text-slate-500">
                Students Trained
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-black text-slate-900">
                50+
              </h3>

              <p className="text-slate-500">
                Expert Mentors
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-black text-slate-900">
                95%
              </h3>

              <p className="text-slate-500">
                Success Rate
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative hidden lg:block"
        >

          <div className="rounded-[40px] border border-white/50 bg-white/60 p-8 shadow-2xl backdrop-blur-xl">

            <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-violet-600 p-10 text-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl">

              <h2 className="text-3xl font-black">
                Build Your Future
              </h2>

              <p className="mt-4 leading-relaxed text-blue-100">
                Learn development, AI, programming,
                and industry-ready skills through
                hands-on mentorship.
              </p>

              <div className="mt-8 space-y-4">

                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-lg">
                  💻 Full Stack Development
                </div>

                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-lg">
                  🤖 Artificial Intelligence
                </div>

                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-lg">
                  🚀 Career Mentorship
                </div>

              </div>

            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}