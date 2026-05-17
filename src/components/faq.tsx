"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Who can join CodingJR programs?",
    answer:
      "Anyone interested in learning modern tech skills can join, whether you are a beginner, student, or working professional.",
  },
  {
    question: "Are the programs fully online?",
    answer:
      "Yes, all our programs are conducted online with live mentorship sessions, recorded classes, and project-based learning.",
  },
  {
    question: "Do you provide placement support?",
    answer:
      "Yes, we provide resume reviews, interview preparation, portfolio guidance, and placement assistance.",
  },
  {
    question: "What technologies will I learn?",
    answer:
      "You’ll learn modern tools like React, Next.js, Tailwind CSS, Node.js, AI tools, cloud deployment, and more.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(0);

  return (
    <section className="px-6 py-24">

      <div className="mx-auto max-w-4xl">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            ❓ Frequently Asked Questions
          </div>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            Got Questions?
            <br />
            We’ve Got Answers
          </h2>

        </motion.div>

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => {
            const isOpen =
              activeIndex === index;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-[28px] border border-white/60 bg-white/70 shadow-lg backdrop-blur-xl"
              >

                <button
                  onClick={() =>
                    setActiveIndex(
                      isOpen ? null : index
                    )
                  }
                  className="flex w-full items-center justify-between px-8 py-6 text-left"
                >

                  <h3 className="text-lg font-bold text-slate-900">
                    {faq.question}
                  </h3>

                  <ChevronDown
                    className={`transition duration-300 ${
                      isOpen
                        ? "rotate-180"
                        : ""
                    }`}
                  />

                </button>

                <AnimatePresence>

                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                    >

                      <div className="px-8 pb-6 text-slate-600">
                        {faq.answer}
                      </div>

                    </motion.div>
                  )}

                </AnimatePresence>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}