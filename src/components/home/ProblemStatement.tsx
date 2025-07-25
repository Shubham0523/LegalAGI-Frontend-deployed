"use client";

import { motion } from "framer-motion";
import { XCircle } from "lucide-react";

export default function ProblemStatement() {
  const problems = [
    {
      id: 1,
      text: "Legal research is time-consuming and often inefficient for busy lawyers",
    },
    {
      id: 2,
      text: "There's a lack of transparent, reliable tools that support deep legal reasoning",
    },
    {
      id: 3,
      text: "Existing AI assistants often hallucinate, giving inaccurate or misleading information",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      className="w-full py-12 md:py-24 bg-gray-900 text-white"
      id="problem"
    >
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white mb-4">
              The Problem
            </h2>
            <div className="h-1 w-20 bg-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-6">
            {problems.map((problem) => (
              <motion.div
                key={problem.id}
                variants={itemVariants}
                className="flex items-start gap-4 bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700"
              >
                <div className="mt-1 text-red-500 flex-shrink-0">
                  <XCircle size={24} />
                </div>
                <div>
                  <p className="text-lg text-gray-200">{problem.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="mt-12 text-center">
            <p className="text-gray-400 max-w-2xl mx-auto">
              When legal professionals lack efficient tools, the ripple effect
              is nationwide — millions are left without clear understanding of
              their rights or legal remedies.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
