"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Home, MessageSquare, FileText, User, Plus } from "lucide-react";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", icon: <Home className="h-5 w-5" />, href: "/" },
  { name: "Chat", icon: <MessageSquare className="h-5 w-5" />, href: "/chat" },
  { name: "Docs", icon: <FileText className="h-5 w-5" />, href: "/docs" },
  { name: "Profile", icon: <User className="h-5 w-5" />, href: "/profile" },
];

export default function MobileNavbar() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState("/");
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    // Update active tab based on current path
    const path = pathname || "/";
    setActiveTab(
      navItems.find((item) => path.startsWith(item.href))?.href || "/"
    );
  }, [pathname]);

  const handleTap = (e: React.MouseEvent, href: string) => {
    // Create ripple effect on tap
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);

    setActiveTab(href);
  };

  return (
    <motion.nav
      className="fixed bottom-4 left-4 right-4 z-50 md:hidden"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="relative">
        {/* Background glow effects */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-70"></div>

        {/* Main navbar container */}
        <div className="relative flex items-center justify-around px-2 py-3 bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          {navItems.map((item, index) => {
            const isActive = activeTab === item.href;

            return (
              <Link href={item.href} key={item.name}>
                <motion.div
                  className={`relative flex flex-col items-center justify-center p-2 rounded-xl ${
                    isActive ? "text-white" : "text-gray-400"
                  }`}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => handleTap(e, item.href)}
                >
                  {/* Active background */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}

                  {/* Icon container */}
                  <div className="relative">
                    {/* Icon */}
                    <div
                      className={`relative z-10 ${isActive ? "text-white" : "text-gray-400"}`}
                    >
                      {item.icon}
                    </div>

                    {/* Pulsing ring for active item */}
                    {isActive && (
                      <motion.div
                        className="absolute -inset-1.5 rounded-full border border-white/20"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 0.3, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "loop",
                        }}
                      />
                    )}

                    {/* Glow effect for active item */}
                    {isActive && (
                      <motion.div
                        className="absolute -inset-2 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-md -z-10"
                        animate={{
                          scale: [1, 1.1, 1],
                          opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "loop",
                        }}
                      />
                    )}
                  </div>

                  {/* Label */}
                  <span
                    className={`text-xs mt-1 font-medium ${
                      isActive ? "text-white" : "text-gray-400"
                    } font-['Inter']`}
                  >
                    {item.name}
                  </span>
                </motion.div>
              </Link>
            );
          })}

          {/* Floating Action Button (FAB) */}
          <motion.div
            className="absolute -top-5 left-1/2 transform -translate-x-1/2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 30,
              delay: 0.3,
            }}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full blur-md opacity-70"></div>

              {/* Button */}
              <button className="relative flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg shadow-purple-900/50">
                <Plus className="h-6 w-6 text-white" />

                {/* Pulsing ring */}
                <motion.div
                  className="absolute -inset-1 rounded-full border border-white/20"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.2, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "loop",
                  }}
                />
              </button>
            </div>
          </motion.div>
        </div>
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

        @font-face {
          font-family: "Orbitron";
          font-style: normal;
          font-weight: 400;
          src: url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700&display=swap");
        }
      `}</style>
    </motion.nav>
  );
}
