"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Server,
  HardDrive,
  BrainCircuit,
  Search,
  Cpu,
  FileText,
  Layers,
} from "lucide-react";

export default function Architecture() {
  const boxVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const arrowVariants = {
    hidden: { opacity: 0, scaleX: 0 },
    visible: {
      opacity: 1,
      scaleX: 1,
      transition: {
        duration: 0.7,
        delay: 0.2,
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <section
      className="w-full py-16 md:py-24 bg-gray-900 text-white"
      id="architecture"
    >
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.h2
              variants={boxVariants}
              className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white mb-4"
            >
              Data Pipeline Architecture
            </motion.h2>
            <motion.div
              variants={boxVariants}
              className="h-1 w-20 bg-purple-600 mx-auto rounded-full"
            ></motion.div>
            <motion.p
              variants={boxVariants}
              className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto"
            >
              End-to-end document processing and AI generation pipeline
            </motion.p>
          </div>

          {/* Desktop diagram */}
          <div className="hidden md:block">
            <div className="relative space-y-8">
              {/* Row 1: Input Flow */}
              <div className="flex justify-center items-center gap-4">
                <motion.div
                  variants={boxVariants}
                  className="w-48 lg:w-72 h-20 lg:h-34 bg-gray-800 border border-gray-700 rounded-lg p-3 flex flex-col justify-center items-center text-center"
                >
                  <Database className="h-5 w-5 text-purple-400 mb-1" />
                  <span className="text-sm font-medium">Google Drive</span>
                  <span className="text-xs text-gray-400">Data Source</span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-0.5 w-12 bg-gradient-to-r from-purple-600 to-purple-400 relative origin-left"
                >
                  <ArrowRight className="absolute -right-2 -top-1.5 h-3 w-3 text-purple-400" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  className="w-48 lg:w-72 h-20 lg:h-34 bg-gray-800 border border-gray-700 rounded-lg p-3 flex flex-col justify-center items-center text-center"
                >
                  <FileText className="h-5 w-5 text-purple-400 mb-1" />
                  <span className="text-sm font-medium">Ingestion</span>
                  <span className="text-xs text-gray-400">Data Collection</span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-0.5 w-12 bg-gradient-to-r from-purple-600 to-purple-400 relative origin-left"
                >
                  <ArrowRight className="absolute -right-2 -top-1.5 h-3 w-3 text-purple-400" />
                </motion.div>

                <div className="flex flex-col items-center">
                  <motion.div
                    variants={boxVariants}
                    className="w-48 lg:w-72 h-20 lg:h-34 bg-gray-800 border border-gray-700 rounded-lg p-3 flex flex-col justify-center items-center text-center"
                  >
                    <Layers className="h-5 w-5 text-purple-400 mb-1" />
                    <span className="text-sm font-medium">Chunking</span>
                    <span className="text-xs text-gray-400">
                      Text Processing
                    </span>
                  </motion.div>

                  {/* Down arrow */}
                  <motion.div
                    variants={arrowVariants}
                    className="relative h-8 flex items-center justify-center"
                  >
                    <div className="absolute w-0.5 h-full bg-gradient-to-b from-purple-600 to-purple-400" />
                    <ArrowRight className="absolute bottom-0 h-3 w-3 text-purple-400 rotate-90" />
                  </motion.div>
                </div>
              </div>
              {/* <div className="flex justify-center mt-2">
                <motion.div
                  variants={arrowVariants}
                  className="flex flex-col items-center"
                >
                  <div className="w-0.5 h-8 bg-gradient-to-b from-purple-600 to-purple-400 relative" />
                  <ArrowRight className="h-3 w-3 text-purple-400 rotate-90 -mt-1" />
                </motion.div>
              </div> */}

              {/* Connecting arrow down */}
              {/* <div className="flex justify-end relative">
                <motion.div
                  variants={arrowVariants}
                  className="w-0.5 h-8 bg-gradient-to-b from-purple-600 to-purple-400 mr-24"
                >
                  <ArrowRight className="absolute -bottom-2 -left-1.5 h-3 w-3 text-purple-400 rotate-90" />
                </motion.div>
              </div> */}

              {/* Row 2: Processing Flow */}
              <div className="flex justify-center items-center gap-4 mb-24 mt-24">
                <div className="flex flex-col items-center">
                  <motion.div
                    variants={boxVariants}
                    // initial="hidden"
                    // animate="visible"
                    className="w-48 lg:w-72 h-20 lg:h-34 bg-gray-800 border border-gray-700 rounded-lg p-3 flex flex-col justify-center items-center text-center"
                  >
                    <Server className="h-5 w-5 text-purple-400" />
                    <span className="text-sm font-medium">Supabase Sync</span>
                    <span className="text-xs text-gray-400">Data Sync</span>
                  </motion.div>
                  <motion.div
                    variants={arrowVariants}
                    className="relative h-8 flex items-center justify-center"
                  >
                    <div className="absolute w-0.5 h-full bg-gradient-to-b from-purple-600 to-purple-400" />
                    <ArrowRight className="absolute bottom-0 h-3 w-3 text-purple-400 rotate-90" />
                  </motion.div>
                </div>

                <motion.div
                  variants={arrowVariants}
                  className="h-0.5 w-12 bg-gradient-to-l from-purple-600 to-purple-400 relative origin-right"
                >
                  <ArrowRight className="absolute -left-2 -top-1.5 h-3 w-3 text-purple-400 rotate-180" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  className="w-48 lg:w-72 h-20 lg:h-34 bg-gray-800 border border-gray-700 rounded-lg p-3 flex flex-col justify-center items-center text-center"
                >
                  <HardDrive className="h-5 w-5 text-purple-400 mb-1" />
                  <span className="text-sm font-medium">Local Storage</span>
                  <span className="text-xs text-gray-400">Data Cache</span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-0.5 w-12 bg-gradient-to-l from-purple-600 to-purple-400 relative origin-right"
                >
                  <ArrowRight className="absolute -left-2 -top-1.5 h-3 w-3 text-purple-400 rotate-180" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  className="w-48 lg:w-72 h-20 lg:h-34 bg-gray-800 border border-gray-700 rounded-lg p-3 flex flex-col justify-center items-center text-center"
                >
                  <BrainCircuit className="h-5 w-5 text-purple-400 mb-1" />
                  <span className="text-sm font-medium">Embeddings</span>
                  <span className="text-xs text-gray-400">Vector Creation</span>
                </motion.div>
              </div>

              {/* Connecting arrows down */}
              {/* <div className="flex justify-between relative px-24">
                <motion.div
                  variants={arrowVariants}
                  className="w-0.5 h-8 bg-gradient-to-b from-purple-600 to-purple-400"
                >
                  <ArrowRight className="absolute -bottom-2 -left-1.5 h-3 w-3 text-purple-400 rotate-90" />
                </motion.div>
                <motion.div
                  variants={arrowVariants}
                  className="w-0.5 h-8 bg-gradient-to-b from-purple-600 to-purple-400"
                >
                  <ArrowRight className="absolute -bottom-2 -left-1.5 h-3 w-3 text-purple-400 rotate-90" />
                </motion.div>
              </div> */}

              {/* Row 3: Output Flow */}
              <div className="flex justify-center items-center gap-4 relative">
                <motion.div
                  variants={boxVariants}
                  className="w-48 lg:w-72 h-20 lg:h-34 bg-gray-800 border border-gray-700 rounded-lg p-3 flex flex-col justify-center items-center text-center"
                >
                  <Database className="h-5 w-5 text-purple-400 mb-1" />
                  <span className="text-sm font-medium">Vector Database</span>
                  <span className="text-xs text-gray-400">Storage</span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-0.5 w-12 bg-gradient-to-r from-purple-600 to-purple-400 relative origin-left"
                >
                  <ArrowRight className="absolute -right-2 -top-1.5 h-3 w-3 text-purple-400" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  className="w-48 lg:w-72 h-20 lg:h-34 bg-gray-800 border border-gray-700 rounded-lg p-3 flex flex-col justify-center items-center text-center"
                >
                  <Search className="h-5 w-5 text-purple-400 mb-1" />
                  <span className="text-sm font-medium">Vector Search</span>
                  <span className="text-xs text-gray-400">
                    Query Processing
                  </span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-0.5 w-12 bg-gradient-to-r from-purple-600 to-purple-400 relative origin-left"
                >
                  <ArrowRight className="absolute -right-2 -top-1.5 h-3 w-3 text-purple-400" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  className="w-48 lg:w-72 h-20 lg:h-34 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-3 flex flex-col justify-center items-center text-center shadow-lg"
                >
                  <Cpu className="h-5 w-5 text-white mb-1" />
                  <span className="text-sm font-medium text-white">
                    LLM Generation
                  </span>
                  <span className="text-xs text-gray-200">AI Response</span>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Mobile diagram (vertical stack) */}
          <div className="md:hidden space-y-4">
            {[
              {
                icon: <Database className="h-6 w-6" />,
                title: "Google Drive",
                description: "Document source",
              },
              {
                icon: <FileText className="h-6 w-6" />,
                title: "Ingestion",
                description: "Data collection",
              },
              {
                icon: <Layers className="h-6 w-6" />,
                title: "Chunking",
                description: "Text processing",
              },
              {
                icon: <BrainCircuit className="h-6 w-6" />,
                title: "Embeddings",
                description: "Vector creation",
              },
              {
                icon: <HardDrive className="h-6 w-6" />,
                title: "Local Storage",
                description: "Data caching",
              },
              {
                icon: <Database className="h-6 w-6" />,
                title: "Vector Database",
                description: "Vector storage",
              },
              {
                icon: <Search className="h-6 w-6" />,
                title: "Vector Search",
                description: "Query processing",
              },
              {
                icon: <Cpu className="h-6 w-6" />,
                title: "LLM Generation",
                description: "AI response generation",
                result: true,
              },
            ].map((item, index) => (
              <div key={index}>
                <motion.div
                  variants={boxVariants}
                  className={`p-4 rounded-lg border ${
                    item.result
                      ? "bg-gradient-to-r from-purple-600 to-purple-800 border-none"
                      : "bg-gray-800 border-gray-700"
                  } flex items-center`}
                >
                  <div className={`flex-shrink-0 p-2 rounded-full bg-gray-700`}>
                    {item.icon}
                  </div>
                  <div className="ml-4">
                    <div
                      className={`font-medium ${item.result ? "text-white" : "text-gray-200"}`}
                    >
                      {item.title}
                    </div>
                    <div
                      className={`text-xs ${
                        item.result ? "text-gray-200" : "text-gray-400"
                      }`}
                    >
                      {item.description}
                    </div>
                  </div>
                </motion.div>
                {index < 7 && (
                  <div className="flex justify-center my-2">
                    <div className="w-0.5 h-4 bg-purple-500"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
