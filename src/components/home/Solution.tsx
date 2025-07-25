"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import {
  Server,
  Database,
  Link as LinkIcon,
  FileText,
  Search,
  BrainCircuit,
  Sparkles,
  ChevronRight,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";

export default function Solution() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);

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

  const solutions = [
    {
      id: 1,
      title: "Data Integration Hub",
      description:
        "Seamless integration with Google Drive and various legal document sources for comprehensive data collection.",
      icon: <Database className="h-8 w-8" />,
      color: "from-blue-500 to-cyan-600",
      secondaryColor: "from-blue-400 to-cyan-500",
      borderColor: "border-blue-500/30",
      glowColor: "bg-blue-500/20",
      shadowColor: "shadow-blue-500/20",
    },
    {
      id: 2,
      title: "Intelligent Processing",
      description:
        "Advanced document chunking and processing pipeline to handle complex legal documents efficiently.",
      icon: <FileText className="h-8 w-8" />,
      color: "from-purple-500 to-indigo-600",
      secondaryColor: "from-purple-400 to-indigo-500",
      borderColor: "border-purple-500/30",
      glowColor: "bg-purple-500/20",
      shadowColor: "shadow-purple-500/20",
    },
    {
      id: 3,
      title: "Vector Database",
      description:
        "Powerful semantic search capabilities using state-of-the-art vector database technology for legal content.",
      icon: <Server className="h-8 w-8" />,
      color: "from-cyan-500 to-blue-600",
      secondaryColor: "from-cyan-400 to-blue-500",
      borderColor: "border-cyan-500/30",
      glowColor: "bg-cyan-500/20",
      shadowColor: "shadow-cyan-500/20",
    },
    {
      id: 4,
      title: "LawChain Sync",
      description:
        "Real-time synchronization with Supabase ensuring data consistency and reliable storage of legal information.",
      icon: <LinkIcon className="h-8 w-8" />,
      color: "from-indigo-500 to-blue-600",
      secondaryColor: "from-indigo-400 to-blue-500",
      borderColor: "border-indigo-500/30",
      glowColor: "bg-indigo-500/20",
      shadowColor: "shadow-indigo-500/20",
    },
    {
      id: 5,
      title: "Legal Search Engine",
      description:
        "Advanced vector search implementation specifically designed for legal document retrieval and analysis.",
      icon: <Search className="h-8 w-8" />,
      color: "from-blue-500 to-purple-600",
      secondaryColor: "from-blue-400 to-purple-500",
      borderColor: "border-blue-500/30",
      glowColor: "bg-blue-500/20",
      shadowColor: "shadow-blue-500/20",
    },
    {
      id: 6,
      title: "Multilingual LLM",
      description:
        "Cutting-edge language model optimized for legal reasoning across multiple Indian languages.",
      icon: <BrainCircuit className="h-8 w-8" />,
      color: "from-purple-500 to-cyan-600",
      secondaryColor: "from-purple-400 to-cyan-500",
      borderColor: "border-purple-500/30",
      glowColor: "bg-purple-500/20",
      shadowColor: "shadow-purple-500/20",
    },
  ];

  return (
    <section
      className="w-full py-16 md:py-28 bg-[#0a0b1e] text-white relative overflow-hidden snap-start"
      id="solution"
      ref={containerRef}
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[size:30px_30px] opacity-5"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0b1e] via-[#111133] to-[#0a0b1e]"></div>

      {/* Animated neon glow elements */}
      <motion.div
        className="absolute h-[40rem] w-[40rem] -top-20 -left-20 bg-gradient-to-br from-blue-500/10 to-cyan-600/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <motion.div
        className="absolute h-[35rem] w-[35rem] bottom-0 right-0 bg-gradient-to-tr from-purple-600/10 to-indigo-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1,
        }}
      />

      {/* Enhanced light flares */}
      <div className="absolute top-20 right-10 h-1.5 w-1.5 bg-blue-400 rounded-full blur-sm opacity-60"></div>
      <div className="absolute bottom-40 left-1/4 h-1 w-1 bg-purple-400 rounded-full blur-sm opacity-50"></div>
      <div className="absolute top-1/3 left-10 h-1 w-1 bg-cyan-400 rounded-full blur-sm opacity-60"></div>
      <div className="absolute top-1/2 right-1/4 h-0.5 w-0.5 bg-white rounded-full blur-[1px] opacity-70"></div>
      <div className="absolute bottom-1/4 left-1/3 h-0.5 w-0.5 bg-white rounded-full blur-[1px] opacity-70"></div>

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
                Our Approach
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
              className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-cyan-200 mb-4"
            >
              Our Solution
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
              Project Nyayra is building the tools and infrastructure needed to
              make legal knowledge easy to access, understand, and use across
              India.
            </motion.p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  delay: index * 0.1 + 0.2,
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.2, ease: "easeOut" },
                }}
                className={`group relative bg-[#111133]/40 backdrop-blur-xl border ${solution.borderColor} rounded-2xl p-8 shadow-lg hover:shadow-xl ${solution.shadowColor} transition-all duration-500 overflow-hidden`}
                onClick={() =>
                  setActiveCard(activeCard === solution.id ? null : solution.id)
                }
              >
                {/* Animated gradient border */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${solution.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}
                ></div>

                {/* Animated glow effect */}
                <div
                  className={`absolute -inset-1 ${solution.glowColor} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-700`}
                ></div>

                {/* Enhanced icon with glow */}
                <div className="relative mb-6">
                  <div
                    className={`relative bg-gradient-to-br ${solution.color} rounded-2xl w-16 h-16 flex items-center justify-center text-white shadow-lg group-hover:shadow-[0_0_25px_rgba(79,70,229,0.4)] transition-all duration-500`}
                  >
                    {solution.icon}

                    {/* Inner glow */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${solution.color} rounded-2xl opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-700`}
                    ></div>

                    {/* Pulsing ring */}
                    <motion.div
                      className={`absolute -inset-1 rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100`}
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0, 0.3, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "loop",
                      }}
                    />
                  </div>

                  {/* Shadow beneath icon */}
                  <div
                    className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1.5 ${solution.glowColor} blur-md rounded-full opacity-0 group-hover:opacity-70 transition-opacity duration-500`}
                  ></div>
                </div>

                <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-blue-100 transition-colors duration-300">
                  {solution.title}
                </h3>

                <p className="text-gray-300 group-hover:text-gray-100 transition-colors duration-300 mb-6">
                  {solution.description}
                </p>

                <AnimatePresence>
                  {activeCard === solution.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-white/10"
                    >
                      <p className="text-sm text-gray-300 mb-4">
                        Discover how our {solution.title} can transform your
                        legal research experience with cutting-edge AI
                        technology.
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.03, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${solution.color} rounded-lg text-sm font-medium text-white shadow-md ${solution.shadowColor}`}
                      >
                        Learn More <ArrowRight size={14} />
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute bottom-6 right-6">
                  <motion.div
                    whileHover={{ scale: 1.1, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r ${solution.color} text-white shadow-md ${solution.shadowColor} group-hover:shadow-lg transition-all duration-300`}
                  >
                    <ChevronRight size={18} />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              delay: 0.6,
            }}
            className="mt-16 text-center p-8 bg-[#111133]/40 backdrop-blur-xl rounded-2xl border border-blue-500/20 shadow-lg shadow-blue-500/5 max-w-3xl mx-auto relative overflow-hidden"
          >
            {/* Animated border */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-30 rounded-2xl transition-opacity duration-700"></div>

            {/* Subtle glow around the box */}
            <div className="absolute inset-0 bg-blue-500/5 rounded-2xl blur-2xl -z-10"></div>

            <p className="text-gray-300 leading-relaxed text-lg">
              By combining cutting-edge AI technology with legal expertise,
              we&apos;re creating a platform that provides accurate,
              transparent, and accessible legal information for everyone.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 0.8,
              }}
              className="mt-8"
            >
              <Link
                href="/about"
                className="group relative inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-medium shadow-lg shadow-blue-900/20 hover:shadow-xl hover:shadow-blue-900/30 transition-all duration-300"
              >
                <span>Explore Our Technology</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                  }}
                >
                  <ExternalLink size={16} />
                </motion.span>
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer rounded-full"></span>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Add global styles for shimmer effect */}
      <style jsx global>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </section>
  );
}
