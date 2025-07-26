"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Code, Star, ExternalLink } from "lucide-react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse position for parallax effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // For scroll-based animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scrollYProgressSpring = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
  });
  const headerOpacity = useTransform(scrollYProgressSpring, [0, 0.5], [1, 0]);
  const headerY = useTransform(scrollYProgressSpring, [0, 0.5], [0, -50]);

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      className="w-full min-h-screen pt-24 py-16 md:py-28 lg:py-32 bg-[#0a0b1e] text-white relative overflow-hidden snap-start"
      id="home"
      ref={containerRef}
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[size:30px_30px] opacity-5"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0b1e] via-[#111133] to-[#0a0b1e]"></div>

      {/* Animated neon glow elements */}
      <motion.div
        className="absolute h-[45rem] w-[45rem] -top-20 -right-20 bg-gradient-to-br from-blue-500/10 to-cyan-600/5 rounded-full blur-3xl"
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
        className="absolute h-[40rem] w-[40rem] -bottom-20 -left-20 bg-gradient-to-tr from-purple-600/10 to-indigo-500/5 rounded-full blur-3xl"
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
      <div className="absolute top-1/4 right-1/4 h-1.5 w-1.5 bg-blue-400 rounded-full blur-sm opacity-60"></div>
      <div className="absolute bottom-1/3 left-1/3 h-1 w-1 bg-purple-400 rounded-full blur-sm opacity-50"></div>
      <div className="absolute top-1/3 left-1/5 h-1 w-1 bg-cyan-400 rounded-full blur-sm opacity-60"></div>
      <div className="absolute top-1/2 right-1/3 h-0.5 w-0.5 bg-white rounded-full blur-[1px] opacity-70"></div>
      <div className="absolute bottom-1/4 left-1/4 h-0.5 w-0.5 bg-white rounded-full blur-[1px] opacity-70"></div>

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <motion.div
          style={{ opacity: headerOpacity, y: headerY }}
          className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]"
        >
          <div className="flex flex-col justify-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="inline-block mb-4 px-5 py-1.5 bg-gradient-to-r from-blue-500/15 to-purple-500/15 backdrop-blur-md rounded-full border border-blue-500/30 self-start"
              >
                <span className="text-blue-300 font-medium tracking-wide flex items-center gap-1.5">
                  <Sparkles size={14} className="text-blue-300" />
                  Project Nyayra
                  <Sparkles size={14} className="text-blue-300" />
                </span>
              </motion.div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-cyan-200 leading-tight">
                Finally, an AI that <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                  doesn&apos;t pretend to be a LAWYER
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-6 text-xl text-blue-100/80 max-w-[600px] leading-relaxed"
              >
                An AI legal chatbot that only answers what it knows — no
                guesswork, no hallucinations, just reliable legal information.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-5 mt-8"
            >
              <Link
                href="/chat"
                className="group relative inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0a0b1e]"
              >
                <span>Try the Chatbot</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                  }}
                  className="ml-2"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer rounded-full"></span>
              </Link>
              <Link
                href="https://www.notion.so/Join-Project-Nyayra-LegalAGI-Help-Us-Build-India-s-Legal-AI-Infrastructure-22989a49cf368081936aced439dc809e"
                target="_blank"
                className="group relative inline-flex h-14 items-center justify-center rounded-full border border-blue-500/30 bg-[#111133]/40 backdrop-blur-sm px-8 font-medium text-gray-200 transition-all duration-300 hover:bg-[#111133]/60 hover:text-white hover:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0a0b1e]"
              >
                <span>Join the Movement</span>
                <ExternalLink className="ml-2 h-4 w-4" />
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer rounded-full"></span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex items-center gap-6 mt-8 text-gray-400"
            >
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "loop",
                    repeatDelay: 3,
                  }}
                >
                  <Star size={16} className="text-yellow-500" />
                </motion.div>
                <span>Open Source</span>
              </div>
              <div className="h-4 w-px bg-gray-700"></div>
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "loop",
                    repeatDelay: 3,
                  }}
                >
                  <Code size={16} className="text-blue-400" />
                </motion.div>
                <span>Built in India</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.9 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="relative w-full max-w-[500px] aspect-square">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/15 to-purple-700/15 blur-2xl opacity-30 animate-pulse"></div>
              <motion.div
                className="relative h-full w-full rounded-2xl border border-blue-500/20 bg-[#111133]/40 backdrop-blur-xl p-6 shadow-lg shadow-blue-900/10 overflow-hidden"
                whileHover={{
                  boxShadow: "0 25px 50px -12px rgba(79, 70, 229, 0.15)",
                  borderColor: "rgba(79, 70, 229, 0.3)",
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Glow effect */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>

                <div className="flex flex-col h-full justify-between">
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-500"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                      <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="text-xs text-gray-400 bg-[#0a0b1e]/70 px-3 py-1 rounded-full backdrop-blur-sm">
                      nyayra.ai
                    </div>
                  </div>

                  <div className="flex-1 flex items-center justify-center">
                    <motion.div
                      className="text-center"
                      initial={{ y: 10 }}
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                    >
                      <div className="text-purple-500 text-6xl mb-6">🧠</div>
                      <div className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-300 mb-2">
                        Legal Knowledge for All
                      </div>
                      <div className="text-sm text-gray-400 mt-2 flex items-center justify-center gap-2">
                        <span className="px-2 py-1 bg-[#0a0b1e]/70 rounded-full text-xs border border-blue-500/20">
                          Open Source
                        </span>
                        <span className="px-2 py-1 bg-[#0a0b1e]/70 rounded-full text-xs border border-purple-500/20">
                          Accurate
                        </span>
                        <span className="px-2 py-1 bg-[#0a0b1e]/70 rounded-full text-xs border border-cyan-500/20">
                          Transparent
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="h-10 w-full rounded-md bg-[#0a0b1e]/70 relative overflow-hidden backdrop-blur-sm border border-blue-500/20">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-600 to-purple-600"
                      initial={{ width: "0%" }}
                      animate={{ width: "70%" }}
                      transition={{
                        duration: 2,
                        delay: 1,
                        ease: "easeInOut",
                      }}
                    ></motion.div>
                    <div className="absolute inset-0 flex items-center justify-center text-xs text-white">
                      Building the future of legal tech...
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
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
