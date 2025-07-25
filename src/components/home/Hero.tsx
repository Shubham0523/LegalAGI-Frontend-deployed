"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      className="w-full pt-24 py-12 md:py-24 lg:py-32 bg-gray-900 text-white relative overflow-hidden"
      id="home"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/70 via-gray-900 to-gray-900 z-0"></div>

      {/* Animated glow effect */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-800 rounded-full opacity-20 blur-3xl animate-pulse"></div>

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-purple-400">
                Project Nyayra
              </h1>
              <p className="mt-4 text-xl text-gray-300 max-w-[600px]">
                India&apos;s First Open Legal AGI Infrastructure
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mt-8"
            >
              <Link
                href="/chat"
                className="inline-flex h-12 items-center justify-center rounded-md bg-purple-600 px-6 font-medium text-white transition-colors hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                Try the Chatbot
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="https://www.notion.so/Join-Project-Nyayra-LegalAGI-Help-Us-Build-India-s-Legal-AI-Infrastructure-22989a49cf368081936aced439dc809e"
                target="_blank"
                className="inline-flex h-12 items-center justify-center rounded-md border border-gray-700 bg-gray-900 px-6 font-medium text-gray-200 transition-colors hover:bg-gray-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                Join the Movement
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.9 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="relative w-full max-w-[500px] aspect-square">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 to-purple-700 blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative h-full w-full rounded-xl border border-gray-800 bg-gray-900/60 backdrop-blur-sm p-6 shadow-2xl">
                <div className="flex flex-col h-full justify-between">
                  <div className="flex justify-between items-center">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-500 mx-2"></div>
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    <div className="flex-1"></div>
                    <div className="text-xs text-gray-400">nyayra.ai</div>
                  </div>

                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-purple-500 text-5xl mb-4">⚖️</div>
                      <div className="text-xl font-semibold text-gray-200">
                        Legal Knowledge for All
                      </div>
                      <div className="text-sm text-gray-400 mt-2">
                        Transparent • Open Source • Multilingual
                      </div>
                    </div>
                  </div>

                  <div className="h-8 w-full rounded-md bg-gray-800 relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-purple-600 to-purple-400 animate-pulse"></div>
                    <div className="absolute inset-0 flex items-center justify-center text-xs text-white">
                      Building the future of legal tech...
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          <p className="mt-4 text-xl text-gray-300 max-w-[600px]">
            *Disclaimer: The chatbot can only be tested locally since clerk does
            not allow authentication in production on vercel deployed apps.
          </p>
        </div>
      </div>
    </section>
  );
}
