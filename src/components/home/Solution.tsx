"use client";

import { motion } from "framer-motion";
import {
  Server,
  Database,
  Link,
  FileText,
  Search,
  BrainCircuit,
} from "lucide-react";

export default function Solution() {
  const solutions = [
    {
      id: 1,
      title: "Data Integration Hub",
      description:
        "Seamless integration with Google Drive and various legal document sources for comprehensive data collection.",
      icon: <Database className="h-8 w-8" />,
    },
    {
      id: 2,
      title: "Intelligent Processing",
      description:
        "Advanced document chunking and processing pipeline to handle complex legal documents efficiently.",
      icon: <FileText className="h-8 w-8" />,
    },
    {
      id: 3,
      title: "Vector Database",
      description:
        "Powerful semantic search capabilities using state-of-the-art vector database technology for legal content.",
      icon: <Server className="h-8 w-8" />,
    },
    {
      id: 4,
      title: "LawChain Sync",
      description:
        "Real-time synchronization with Supabase ensuring data consistency and reliable storage of legal information.",
      icon: <Link className="h-8 w-8" />,
    },
    {
      id: 5,
      title: "Legal Search Engine",
      description:
        "Advanced vector search implementation specifically designed for legal document retrieval and analysis.",
      icon: <Search className="h-8 w-8" />,
    },
    {
      id: 6,
      title: "Multilingual LLM",
      description:
        "Cutting-edge language model optimized for legal reasoning across multiple Indian languages.",
      icon: <BrainCircuit className="h-8 w-8" />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section
      className="w-full py-12 md:py-24 bg-gray-900 text-white relative overflow-hidden"
      id="solution"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]"></div>
      <div className="absolute h-80 w-80 -top-40 -right-20 bg-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute h-80 w-80 -bottom-40 -left-20 bg-purple-700/20 rounded-full blur-3xl"></div>

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="text-center mb-12">
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white mb-4"
            >
              Our Solution
            </motion.h2>
            <motion.div
              variants={itemVariants}
              className="h-1 w-20 bg-purple-600 mx-auto rounded-full"
            ></motion.div>
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto"
            >
              Project Nyayra is building the tools and infrastructure needed to
              make legal knowledge easy to access, understand, and use across
              India.
            </motion.p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <motion.div
                key={solution.id}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-xl p-6 shadow-xl"
              >
                <div className="bg-purple-900/30 rounded-lg w-14 h-14 flex items-center justify-center mb-4 text-purple-400">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {solution.title}
                </h3>
                <p className="text-gray-400">{solution.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
