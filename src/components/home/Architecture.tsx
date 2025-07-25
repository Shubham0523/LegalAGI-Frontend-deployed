"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useScroll,
} from "framer-motion";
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
  Sparkles,
} from "lucide-react";
import { useRef, useEffect } from "react";

export default function Architecture() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse position for parallax effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // For scroll-based animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scrollYProgressSpring = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
  });
  const opacity = useTransform(scrollYProgressSpring, [0, 0.2], [0, 1]);

  // Track mouse position for parallax effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const boxVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
      },
    },
  };

  const arrowVariants = {
    hidden: { opacity: 0, scaleX: 0 },
    visible: {
      opacity: 1,
      scaleX: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
        delay: 0.2,
      },
    },
  };

  return (
    <section
      className="w-full py-16 md:py-28 bg-gray-950 text-white relative overflow-hidden snap-start"
      id="architecture"
      ref={containerRef}
    >
      {/* Enhanced background elements */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[size:30px_30px] opacity-5"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-black"></div>

      {/* Animated neon glow elements */}
      <motion.div
        className="absolute h-[35rem] w-[35rem] -top-20 -left-20 bg-gradient-to-br from-blue-500/15 to-indigo-600/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.15, 0.2, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <motion.div
        className="absolute h-[30rem] w-[30rem] bottom-0 right-0 bg-gradient-to-tr from-purple-600/15 to-pink-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1,
        }}
      />

      {/* Enhanced light flares */}
      <div className="absolute top-20 right-10 h-1.5 w-1.5 bg-blue-400 rounded-full blur-sm opacity-80"></div>
      <div className="absolute bottom-40 left-1/4 h-1 w-1 bg-purple-400 rounded-full blur-sm opacity-70"></div>
      <div className="absolute top-1/3 left-10 h-1 w-1 bg-pink-400 rounded-full blur-sm opacity-80"></div>
      <div className="absolute top-1/2 right-1/4 h-0.5 w-0.5 bg-white rounded-full blur-[1px] opacity-90"></div>
      <div className="absolute bottom-1/4 left-1/3 h-0.5 w-0.5 bg-white rounded-full blur-[1px] opacity-90"></div>

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <motion.div
          style={{ opacity }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: 0.1,
              }}
              className="inline-block mb-4 px-5 py-1.5 bg-gradient-to-r from-blue-500/15 to-purple-500/15 backdrop-blur-md rounded-full border border-blue-500/30"
            >
              <span className="text-blue-300 font-medium tracking-wide flex items-center gap-1.5">
                <Sparkles size={14} className="text-blue-300" />
                Technical Overview
                <Sparkles size={14} className="text-blue-300" />
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: 0.2,
              }}
              className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200 mb-4"
            >
              Data Pipeline Architecture
            </motion.h2>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "8rem" }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 0.3,
              }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-500 mx-auto rounded-full"
            ></motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 0.4,
              }}
              className="mt-6 text-lg text-blue-100/80 max-w-3xl mx-auto"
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
                  className="group relative w-48 lg:w-72 h-20 lg:h-34 bg-gray-900/40 backdrop-blur-xl border border-gray-800/40 rounded-xl p-3 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] hover:bg-gray-800/50 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity duration-700"></div>
                  <Database className="h-5 w-5 text-blue-400 mb-1" />
                  <span className="text-sm font-medium group-hover:text-blue-100 transition-colors duration-300">
                    Google Drive
                  </span>
                  <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    Data Source
                  </span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-[2px] w-12 bg-gradient-to-r from-blue-600 to-purple-500 relative origin-left flex items-center"
                >
                  <ArrowRight className="absolute -right-1 h-3 w-3 text-purple-400" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  className="group relative w-48 lg:w-72 h-20 lg:h-34 bg-gray-900/40 backdrop-blur-xl border border-gray-800/40 rounded-xl p-3 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] hover:bg-gray-800/50 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity duration-700"></div>
                  <FileText className="h-5 w-5 text-purple-400 mb-1" />
                  <span className="text-sm font-medium group-hover:text-blue-100 transition-colors duration-300">
                    Ingestion
                  </span>
                  <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    Data Collection
                  </span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-[2px] w-12 bg-gradient-to-r from-blue-600 to-purple-500 relative origin-left flex items-center"
                >
                  <ArrowRight className="absolute -right-1 h-3 w-3 text-purple-400" />
                </motion.div>

                <div className="flex flex-col items-center">
                  <motion.div
                    variants={boxVariants}
                    className="group relative w-48 lg:w-72 h-20 lg:h-34 bg-gray-900/40 backdrop-blur-xl border border-gray-800/40 rounded-xl p-3 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] hover:bg-gray-800/50 transition-all duration-500"
                  >
                    <div className="absolute inset-0 bg-pink-500/5 opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity duration-700"></div>
                    <Layers className="h-5 w-5 text-pink-400 mb-1" />
                    <span className="text-sm font-medium group-hover:text-blue-100 transition-colors duration-300">
                      Chunking
                    </span>
                    <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      Text Processing
                    </span>
                  </motion.div>

                  {/* Down arrow */}
                  <motion.div
                    variants={arrowVariants}
                    className="h-8 w-[2px] bg-gradient-to-b from-blue-600 to-purple-500 relative flex justify-center"
                  >
                    <ArrowRight className="absolute bottom-0 rotate-90 h-3 w-3 text-purple-400 translate-y-1" />
                  </motion.div>
                </div>
              </div>

              {/* Row 2: Processing Flow */}
              <div className="flex justify-center items-center gap-4 mb-24 mt-24">
                <div className="flex flex-col items-center">
                  <motion.div
                    variants={boxVariants}
                    className="group relative w-48 lg:w-72 h-20 lg:h-34 bg-gray-900/40 backdrop-blur-xl border border-gray-800/40 rounded-xl p-3 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] hover:bg-gray-800/50 transition-all duration-500"
                  >
                    <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity duration-700"></div>
                    <Server className="h-5 w-5 text-indigo-400 mb-1" />
                    <span className="text-sm font-medium group-hover:text-blue-100 transition-colors duration-300">
                      Supabase Sync
                    </span>
                    <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      Data Sync
                    </span>
                  </motion.div>
                  <motion.div
                    variants={arrowVariants}
                    className="h-8 w-[2px] bg-gradient-to-b from-blue-600 to-purple-500 relative flex justify-center"
                  >
                    <ArrowRight className="absolute bottom-0 rotate-90 h-3 w-3 text-purple-400 translate-y-1" />
                  </motion.div>
                </div>

                <motion.div
                  variants={arrowVariants}
                  className="h-[2px] w-12 bg-gradient-to-l from-blue-600 to-purple-500 relative origin-right flex items-center"
                >
                  <ArrowRight className="absolute -left-1 rotate-180 h-3 w-3 text-purple-400" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  className="group relative w-48 lg:w-72 h-20 lg:h-34 bg-gray-900/40 backdrop-blur-xl border border-gray-800/40 rounded-xl p-3 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] hover:bg-gray-800/50 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity duration-700"></div>
                  <HardDrive className="h-5 w-5 text-cyan-400 mb-1" />
                  <span className="text-sm font-medium group-hover:text-blue-100 transition-colors duration-300">
                    Local Storage
                  </span>
                  <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    Data Cache
                  </span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-[2px] w-12 bg-gradient-to-l from-blue-600 to-purple-500 relative origin-right flex items-center"
                >
                  <ArrowRight className="absolute -left-1 rotate-180 h-3 w-3 text-purple-400" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  className="group relative w-48 lg:w-72 h-20 lg:h-34 bg-gray-900/40 backdrop-blur-xl border border-gray-800/40 rounded-xl p-3 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] hover:bg-gray-800/50 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-violet-500/5 opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity duration-700"></div>
                  <BrainCircuit className="h-5 w-5 text-violet-400 mb-1" />
                  <span className="text-sm font-medium group-hover:text-blue-100 transition-colors duration-300">
                    Embeddings
                  </span>
                  <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    Vector Creation
                  </span>
                </motion.div>
              </div>

              {/* Row 3: Output Flow */}
              <div className="flex justify-center items-center gap-4 relative">
                <motion.div
                  variants={boxVariants}
                  className="group relative w-48 lg:w-72 h-20 lg:h-34 bg-gray-900/40 backdrop-blur-xl border border-gray-800/40 rounded-xl p-3 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] hover:bg-gray-800/50 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity duration-700"></div>
                  <Database className="h-5 w-5 text-blue-400 mb-1" />
                  <span className="text-sm font-medium group-hover:text-blue-100 transition-colors duration-300">
                    Vector Database
                  </span>
                  <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    Storage
                  </span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-[2px] w-12 bg-gradient-to-r from-blue-600 to-purple-500 relative origin-left flex items-center"
                >
                  <ArrowRight className="absolute -right-1 h-3 w-3 text-purple-400" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  className="group relative w-48 lg:w-72 h-20 lg:h-34 bg-gray-900/40 backdrop-blur-xl border border-gray-800/40 rounded-xl p-3 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] hover:bg-gray-800/50 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity duration-700"></div>
                  <Search className="h-5 w-5 text-purple-400 mb-1" />
                  <span className="text-sm font-medium group-hover:text-blue-100 transition-colors duration-300">
                    Vector Search
                  </span>
                  <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    Query Processing
                  </span>
                </motion.div>

                <motion.div
                  variants={arrowVariants}
                  className="h-[2px] w-12 bg-gradient-to-r from-blue-600 to-purple-500 relative origin-left flex items-center"
                >
                  <ArrowRight className="absolute -right-1 h-3 w-3 text-purple-400" />
                </motion.div>

                <motion.div
                  variants={boxVariants}
                  whileHover={{ scale: 1.05 }}
                  className="relative w-48 lg:w-72 h-20 lg:h-34 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-3 flex flex-col justify-center items-center text-center shadow-[0_8px_25px_rgba(79,70,229,0.4)]"
                >
                  <div className="absolute inset-0 bg-white/5 rounded-xl"></div>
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
                color: "text-blue-400",
              },
              {
                icon: <FileText className="h-6 w-6" />,
                title: "Ingestion",
                description: "Data collection",
                color: "text-purple-400",
              },
              {
                icon: <Layers className="h-6 w-6" />,
                title: "Chunking",
                description: "Text processing",
                color: "text-pink-400",
              },
              {
                icon: <BrainCircuit className="h-6 w-6" />,
                title: "Embeddings",
                description: "Vector creation",
                color: "text-violet-400",
              },
              {
                icon: <HardDrive className="h-6 w-6" />,
                title: "Local Storage",
                description: "Data caching",
                color: "text-cyan-400",
              },
              {
                icon: <Database className="h-6 w-6" />,
                title: "Vector Database",
                description: "Vector storage",
                color: "text-blue-400",
              },
              {
                icon: <Search className="h-6 w-6" />,
                title: "Vector Search",
                description: "Query processing",
                color: "text-purple-400",
              },
              {
                icon: <Cpu className="h-6 w-6" />,
                title: "LLM Generation",
                description: "AI response generation",
                color: "text-white",
                result: true,
              },
            ].map((item, index) => (
              <div key={index}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    delay: index * 0.1,
                  }}
                  className={`p-4 rounded-xl backdrop-blur-xl border ${
                    item.result
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 border-none shadow-[0_8px_25px_rgba(79,70,229,0.3)]"
                      : "bg-gray-900/40 border-gray-800/40 shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
                  } flex items-center`}
                >
                  <div
                    className={`flex-shrink-0 p-2 rounded-full ${item.result ? "bg-white/10" : "bg-gray-800/70"}`}
                  >
                    <div className={item.color}>{item.icon}</div>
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
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: 16 }}
                      transition={{ delay: index * 0.1 + 0.1, duration: 0.3 }}
                      className="w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"
                    ></motion.div>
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
