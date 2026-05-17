"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Full Stack Student",
    review:
      "CodingJR completely transformed my learning experience. The mentorship and real-world projects helped me land my first internship.",
  },
  {
    name: "Priya Verma",
    role: "AI Program Student",
    review:
      "The AI curriculum was practical and beginner-friendly. I built projects I never thought I could create before joining.",
  },
  {
    name: "Rahul Mehta",
    role: "Web Development Student",
    review:
      "The instructors were supportive, and the hands-on approach made learning modern web development much easier.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="px-6 py-24"
    >

      <div className="mx-auto max-w-7xl">

        {/* HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700">
            ⭐ Student Testimonials
          </div>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 md:text-5xl">

            What Our
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              {" "}
              Students Say
            </span>

          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Hear from students who transformed their careers
            through our modern learning programs and mentorship.
          </p>

        </motion.div>

        {/* TESTIMONIAL CARDS */}

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {testimonials.map((item, index) => (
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
              className="rounded-[32px] border border-white/60 bg-white/70 p-8 shadow-lg backdrop-blur-xl transition hover:shadow-2xl"
            >

              {/* STARS */}

              <div className="flex gap-1 text-yellow-400">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="currentColor"
                  />
                ))}

              </div>

              {/* REVIEW */}

              <p className="mt-6 leading-relaxed text-slate-600">
                “{item.review}”
              </p>

              {/* USER */}

              <div className="mt-8 flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-lg font-bold text-white shadow-lg">

                  {item.name.charAt(0)}

                </div>

                <div>

                  <h3 className="font-bold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {item.role}
                  </p>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}