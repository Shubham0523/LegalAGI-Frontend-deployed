"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useScroll,
} from "framer-motion";
import {
  Github,
  Linkedin,
  Twitter,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { useRef, useEffect } from "react";

export default function CallToAction() {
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

  return (
    <section
      className="w-full py-16 md:py-28 bg-[#0a0b1e] text-white relative overflow-hidden snap-start"
      id="contribute"
      ref={containerRef}
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[size:30px_30px] opacity-5"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0b1e] via-[#111133] to-[#0a0b1e]"></div>

      {/* Animated neon glow elements */}
      <motion.div
        className="absolute h-[40rem] w-[40rem] -top-20 -right-20 bg-gradient-to-br from-blue-500/10 to-cyan-600/5 rounded-full blur-3xl"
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
        className="absolute h-[35rem] w-[35rem] -bottom-20 -left-20 bg-gradient-to-tr from-purple-600/10 to-indigo-500/5 rounded-full blur-3xl"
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
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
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
              Join Our Community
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
            Get Involved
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
            className="mt-6 text-lg text-blue-100/80 max-w-2xl mx-auto"
          >
            Join our community of legal experts, developers, and advocates
            working to make legal knowledge accessible to all Indians.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              delay: 0.5,
            }}
            className="flex flex-col sm:flex-row gap-5 justify-center mt-10 mb-12"
          >
            <Link
              href="https://github.com/NyayraAI/LegalAGI"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0a0b1e]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer"></span>
              <Github className="mr-2 h-5 w-5" />
              Contribute on GitHub
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="ml-2"
              >
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Link>

            <Link
              href="https://twitter.com/NyayraAI"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex h-14 items-center justify-center rounded-full border border-blue-500/30 bg-[#111133]/40 backdrop-blur-xl px-8 py-3 font-medium text-gray-200 transition-all duration-300 hover:bg-[#111133]/60 hover:text-white hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/20 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0a0b1e]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/10 to-blue-600/0 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer"></span>
              <Twitter className="mr-2 h-5 w-5 text-blue-400" />
              Follow on Twitter
              <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>

            <Link
              href="https://www.linkedin.com/company/nyayra-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex h-14 items-center justify-center rounded-full border border-blue-500/30 bg-[#111133]/40 backdrop-blur-xl px-8 py-3 font-medium text-gray-200 transition-all duration-300 hover:bg-[#111133]/60 hover:text-white hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/20 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0a0b1e]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/10 to-blue-600/0 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer"></span>
              <Linkedin className="mr-2 h-5 w-5 text-blue-400" />
              Follow on Linkedin
              <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>
          </motion.div>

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
              Together, we can revolutionize access to legal information and
              create a more just society through technology.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-8 mt-8">
              <div className="flex flex-col items-center">
                <motion.span
                  className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.7,
                  }}
                >
                  Open Source
                </motion.span>
                <span className="text-sm text-gray-400 mt-1">
                  Community-driven
                </span>
              </div>

              <div className="hidden sm:block h-10 w-px bg-blue-500/20"></div>

              <div className="flex flex-col items-center">
                <motion.span
                  className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.8,
                  }}
                >
                  Transparent
                </motion.span>
                <span className="text-sm text-gray-400 mt-1">
                  Verifiable results
                </span>
              </div>

              <div className="hidden sm:block h-10 w-px bg-blue-500/20"></div>

              <div className="flex flex-col items-center">
                <motion.span
                  className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.9,
                  }}
                >
                  Accessible
                </motion.span>
                <span className="text-sm text-gray-400 mt-1">For everyone</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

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
