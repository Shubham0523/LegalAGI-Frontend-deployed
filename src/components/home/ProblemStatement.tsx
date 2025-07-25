"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
  useScroll,
} from "framer-motion";
import {
  XCircle,
  ChevronRight,
  AlertTriangle,
  FileSearch,
  Sparkles,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function ProblemStatement() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [modalContent, setModalContent] = useState<{
    title: string;
    details: string;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Mouse position for parallax effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Handle touch swipe
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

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

  const problems = [
    {
      id: 1,
      title: "Time-Consuming Research",
      text: "Legal research is time-consuming and often inefficient for busy lawyers",
      icon: <FileSearch size={24} />,
      color: "from-blue-500 to-indigo-600",
      secondaryColor: "from-blue-400 to-indigo-500",
      details:
        "Traditional legal research methods require hours of sifting through cases, statutes, and precedents. This inefficiency costs legal professionals valuable time and resources.",
      bgGlow: "bg-blue-500/20",
    },
    {
      id: 2,
      title: "Lack of Transparency",
      text: "There's a lack of transparent, reliable tools that support deep legal reasoning",
      icon: <XCircle size={24} />,
      color: "from-purple-500 to-fuchsia-600",
      secondaryColor: "from-purple-400 to-fuchsia-500",
      details:
        "Current legal tools often operate as black boxes, providing answers without explaining their reasoning or sources, making it difficult to verify accuracy or build trust.",
      bgGlow: "bg-purple-500/20",
    },
    {
      id: 3,
      title: "AI Hallucinations",
      text: "Existing AI assistants often hallucinate, giving inaccurate or misleading information",
      icon: <AlertTriangle size={24} />,
      color: "from-pink-500 to-rose-600",
      secondaryColor: "from-pink-400 to-rose-500",
      details:
        "Many AI systems generate plausible-sounding but factually incorrect legal information, creating serious risks for legal practitioners and their clients.",
      bgGlow: "bg-pink-500/20",
    },
  ];

  // Magnetic hover effect
  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    index: number
  ) => {
    if (!cardRefs.current[index]) return;

    const card = cardRefs.current[index];
    const rect = card?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const maxMovement = 12;

    const moveX = ((x - centerX) / centerX) * maxMovement;
    const moveY = ((y - centerY) / centerY) * maxMovement;

    if (card) {
      card.style.transform = `perspective(1000px) rotateX(${-moveY * 0.5}deg) rotateY(${moveX * 0.5}deg) scale3d(1.03, 1.03, 1.03)`;
    }
  };

  const handleMouseLeave = (index: number) => {
    if (cardRefs.current[index]) {
      cardRefs.current[index]!.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentCardIndex < problems.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    }

    if (isRightSwipe && currentCardIndex > 0) {
      setCurrentCardIndex((prev) => prev - 1);
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const handleCardClick = (index: number) => {
    setActiveIndex(index);
    setModalContent({
      title: problems[index].title,
      details: problems[index].details,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setTimeout(() => setModalContent(null), 300);
  };

  return (
    <section
      className="w-full min-h-screen py-16 md:py-28 bg-[#0a0b1e] text-white relative overflow-hidden snap-start"
      id="problem"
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
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[30rem] w-[30rem] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 2,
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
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
                Critical Issues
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
              The Problem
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
              Challenges that demand innovative solutions in the legal landscape
            </motion.p>
          </div>

          {/* Desktop view - all cards visible */}
          <div className="hidden md:block">
            <div className="space-y-10">
              {problems.map((problem, index) => (
                <motion.div
                  key={problem.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                    return undefined;
                  }}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    delay: index * 0.15 + 0.2,
                  }}
                  onMouseMove={(e) => handleMouseMove(e, index)}
                  onMouseLeave={() => handleMouseLeave(index)}
                  onClick={() => handleCardClick(index)}
                  className="group relative flex items-start gap-7 p-8 rounded-2xl border transition-all duration-500 cursor-pointer
                    bg-[#111133]/40 backdrop-blur-xl border-blue-500/20 shadow-lg hover:shadow-xl hover:bg-[#111133]/60"
                  style={{
                    transition:
                      "transform 0.3s cubic-bezier(0.17, 0.67, 0.83, 0.67), box-shadow 0.3s ease-out, background-color 0.3s ease",
                  }}
                >
                  {/* Animated gradient border */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${problem.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}
                  ></div>

                  {/* Animated glow effect */}
                  <div
                    className={`absolute -inset-1 ${problem.bgGlow} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-700`}
                  ></div>

                  {/* Enhanced icon with glow */}
                  <div className="relative">
                    <div
                      className={`relative bg-gradient-to-br ${problem.color} rounded-2xl w-16 h-16 flex items-center justify-center text-white shadow-lg
                      group-hover:shadow-[0_0_25px_rgba(79,70,229,0.4)] transition-all duration-500`}
                    >
                      {problem.icon}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${problem.color} rounded-2xl opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-700`}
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
                      className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1.5 ${problem.bgGlow} blur-md rounded-full opacity-0 group-hover:opacity-70 transition-opacity duration-500`}
                    ></div>
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-blue-100 transition-colors duration-300">
                      {problem.title}
                    </h3>
                    <p className="text-lg text-gray-300 group-hover:text-gray-100 transition-colors duration-300">
                      {problem.text}
                    </p>

                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: {
                              height: {
                                type: "spring",
                                stiffness: 100,
                                damping: 20,
                              },
                              opacity: { duration: 0.5 },
                            },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                              height: {
                                type: "spring",
                                stiffness: 300,
                                damping: 20,
                              },
                              opacity: { duration: 0.2 },
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <p className="mt-5 text-gray-400 border-t border-white/10 pt-5">
                            {problem.details}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.button
                      whileHover={{ scale: 1.05, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`mt-5 flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r ${problem.color} text-white text-sm font-medium shadow-md`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick(index);
                      }}
                    >
                      Learn More <ChevronRight size={16} />
                      {/* Button glow */}
                      <motion.span
                        className="absolute inset-0 rounded-full"
                        animate={{
                          boxShadow: [
                            "0 0 0px rgba(59, 130, 246, 0)",
                            "0 0 8px rgba(59, 130, 246, 0.5)",
                            "0 0 0px rgba(59, 130, 246, 0)",
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Enhanced mobile swipeable cards */}
          <div
            className="md:hidden relative w-full overflow-hidden"
            ref={cardsContainerRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
              style={{ transform: `translateX(-${currentCardIndex * 100}%)` }}
            >
              {problems.map((problem, index) => (
                <motion.div
                  key={problem.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 400,
                      damping: 25,
                      delay: index * 0.1,
                    },
                  }}
                  className="min-w-full px-2"
                >
                  <div
                    className="relative flex flex-col items-start p-7 rounded-2xl border transition-all duration-300
                      bg-[#111133]/40 backdrop-blur-xl border-blue-500/20 shadow-lg"
                    style={{
                      boxShadow: `0 10px 30px rgba(0, 0, 0, 0.2), 
                                  0 0 0 1px rgba(255, 255, 255, 0.05),
                                  inset 0 0 20px rgba(${
                                    index === 0
                                      ? "59, 130, 246"
                                      : index === 1
                                        ? "168, 85, 247"
                                        : "236, 72, 153"
                                  }, 0.05)`,
                    }}
                  >
                    {/* Animated gradient border */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${problem.color} opacity-5 rounded-2xl`}
                    ></div>

                    <div className="flex w-full justify-between items-start mb-5 relative z-10">
                      <div className="relative">
                        <div
                          className={`relative bg-gradient-to-br ${problem.color} rounded-xl w-14 h-14 flex items-center justify-center text-white shadow-lg`}
                        >
                          {problem.icon}
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${problem.secondaryColor} rounded-xl opacity-40 blur-md`}
                          ></div>
                        </div>
                        {/* Shadow beneath icon */}
                        <div
                          className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-10 h-1.5 ${problem.bgGlow} blur-md rounded-full`}
                        ></div>
                      </div>

                      <div className="text-red-400 flex-shrink-0">
                        <XCircle size={20} className="drop-shadow-md" />
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-sm">
                      {problem.title}
                    </h3>

                    <p className="text-gray-300 mb-6 drop-shadow-sm">
                      {problem.text}
                    </p>

                    <button
                      onClick={() => handleCardClick(index)}
                      className={`mt-auto self-end flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r ${problem.color} text-white font-medium text-sm transition-transform duration-200 active:scale-95 shadow-md`}
                    >
                      Learn More <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Enhanced pagination dots */}
            <div className="flex justify-center gap-3 mt-8">
              {problems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentCardIndex(index)}
                  className="group relative"
                  aria-label={`Go to slide ${index + 1}`}
                >
                  <div
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      currentCardIndex === index
                        ? "bg-gradient-to-r from-blue-400 to-purple-500 w-8"
                        : "bg-gray-700 hover:bg-gray-600"
                    }`}
                  ></div>

                  {/* Dot glow effect */}
                  {currentCardIndex === index && (
                    <div className="absolute inset-0 bg-blue-400/30 rounded-full blur-md -z-10"></div>
                  )}
                </button>
              ))}
            </div>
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
              When legal professionals lack efficient tools, the ripple effect
              is nationwide — millions are left without clear understanding of
              their rights or legal remedies.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced modal popup */}
      <AnimatePresence>
        {showModal && modalContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              className="absolute inset-0 bg-[#0a0b1e]/70"
              onClick={handleCloseModal}
            ></motion.div>

            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{
                scale: 1,
                y: 0,
                opacity: 1,
                transition: { type: "spring", stiffness: 400, damping: 30 },
              }}
              exit={{
                scale: 0.9,
                y: 30,
                opacity: 0,
                transition: { duration: 0.2 },
              }}
              className="relative w-full max-w-md bg-[#111133]/90 backdrop-blur-xl rounded-2xl border border-blue-500/20 p-8 shadow-lg shadow-blue-900/10 overflow-hidden"
            >
              {/* Enhanced modal glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl"></div>

              {/* Animated decorative elements */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-purple-500/0"></div>

              <button
                onClick={handleCloseModal}
                className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors"
              >
                <motion.div
                  whileHover={{ rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <XCircle size={20} />
                </motion.div>
              </button>

              <h3 className="text-2xl font-bold text-white mb-4 pr-6">
                {modalContent.title}
              </h3>

              <p className="text-gray-300 leading-relaxed">
                {modalContent.details}
              </p>

              <div className="mt-8 flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium text-sm transition-transform duration-200 shadow-lg shadow-blue-900/20"
                  onClick={handleCloseModal}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
