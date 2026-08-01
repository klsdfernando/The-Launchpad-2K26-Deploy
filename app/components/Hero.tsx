// components/Hero.tsx
"use client";
import Navbar from "./Navbar";
import Link from "next/link";
import { Lightbulb, Users, Trophy, Rocket, GraduationCap } from "lucide-react";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
const Hero = () => {
  const cardsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cards =
      cardsRef.current?.querySelectorAll<HTMLDivElement>(".hero-card");
    if (!cards) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="w-full min-h-screen flex flex-col relative font-sans overflow-hidden">
      {/* Ambient background */}
      <Navbar />
      <section className="flex-grow w-full flex items-center py-6 sm:py-12 px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Hero Text Contents */}
          <div className="lg:col-span-6 flex flex-col items-start justify-start text-left w-full">
            {/* Badge */}
            <div className="bg-purple-200 flex justify-start rounded-full px-4 py-2 font-semibold w-fit my-4 sm:my-6">
              <h3 className="text-xs sm:text-[13px] text-gray-900 font-heading">
                An Initiative By ECSC
              </h3>
            </div>
            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] leading-[1.08] mb-4 sm:mb-6 text-gray-900 font-heading">
              Turn your idea into{" "}
              <span className="relative inline-block">
                <span className="bg-[#4D0ECE] bg-clip-text text-transparent">
                  a product.
                </span>
              </span>
            </h1>
            {/* Subtitle */}
            <h3 className="my-4 text-xl sm:text-2xl text-[#4D0ECE] font-semibold font-heading">
              Powering the next generation of innovators
            </h3>
            {/* Paragraph */}
            <p className="text-base sm:text-lg text-gray-900 leading-relaxed mb-10 max-w-xl">
              The Launchpad is a national tech &amp; entrepreneurship
              competition run by the Electronics and Computer Science Club
              (ECSC) at the University of Kelaniya — for school and university
              teams ready to pitch, build, and exhibit real solutions.
            </p>
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-start items-start sm:items-center gap-3 mb-8">
              <Link
                href="/signup"
                className="group w-full sm:w-auto px-6 py-3 rounded-xl bg-[#4D0ECE] text-white text-sm font-semibold shadow-lg hover:bg-gray-800 transition-all hover:shadow-xl inline-flex items-center justify-center gap-2"
              >
                Get Started
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="#demo"
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-200 bg-white/60 backdrop-blur text-gray-700 text-sm font-semibold hover:bg-white transition-all hover:border-gray-300 shadow-sm text-center"
              >
                Register Now
              </Link>
            </div>
            {/* Trust line */}
            <div className="flex items-center justify-start gap-3 mt-5 text-xs text-gray-400">
              <span className="font-medium text-gray-500">
                Presented by ECSC · University of Kelaniya
              </span>
            </div>
            {/* Bottom Cards */}
            <div
              ref={cardsRef}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-10"
            >
              {/* Card 1 */}
              <div
                className="hero-card flex items-center px-4 gap-4 p-3 bg-white/20 backdrop-blur-md border border-white/40 hover:bg-white/50 hover:border-purple-300/50 hover:shadow-purple-100 shadow-lg hover:shadow-xl rounded-2xl transition-[box-shadow,border-color,background-color,transform] duration-300 hover:-translate-y-1"
                style={{
                  opacity: 0,
                  transform: "translateY(24px)",
                  transition: "opacity 0.6s ease, transform 0.6s ease",
                }}
              >
                <div className="flex-shrink-0 bg-purple-100 p-3 rounded-xl flex items-center justify-center">
                  <Lightbulb className="text-[#4D0ECE] w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900 font-heading">
                    Innovation
                  </h2>
                  <p className="text-xs text-gray-600 mt-1">
                    Ideas and prototypes developed
                  </p>
                </div>
              </div>
              {/* Card 2 */}
              <div
                className="hero-card flex items-center px-4 gap-4 p-3 bg-white/20 backdrop-blur-md border border-white/40 hover:bg-white/50 hover:border-purple-300/50 hover:shadow-purple-100 shadow-lg hover:shadow-xl rounded-2xl hover:-translate-y-1"
                style={{
                  opacity: 0,
                  transform: "translateY(24px)",
                  transition:
                    "opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s",
                }}
              >
                <div className="flex-shrink-0 bg-purple-100 p-3 rounded-xl flex items-center justify-center">
                  <Users className="text-[#4D0ECE] w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900 font-heading">
                    Mentorship
                  </h2>
                  <p className="text-xs text-gray-600 mt-1">
                    Guidance from industry experts
                  </p>
                </div>
              </div>
              {/* Card 3 */}
              <div
                className="hero-card flex items-center px-4 gap-4 p-3 bg-white/20 backdrop-blur-md border border-white/40 hover:bg-white/50 hover:border-purple-300/50 hover:shadow-purple-100 shadow-lg hover:shadow-xl rounded-2xl hover:-translate-y-1"
                style={{
                  opacity: 0,
                  transform: "translateY(24px)",
                  transition:
                    "opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s",
                }}
              >
                <div className="flex-shrink-0 bg-purple-100 p-3 rounded-xl flex items-center justify-center">
                  <Trophy className="text-purple-700 w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900 font-heading">
                    Competition
                  </h2>
                  <p className="text-xs text-gray-600 mt-1">
                    Cash prizes and recognitions
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Right Column: Animated Interactive Showcase */}
          <div className="flex lg:col-span-6 items-center justify-center relative w-full mt-8 lg:mt-0 px-2 sm:px-6">
            {/* Ambient Gradient Orbs */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tr from-purple-600/30 to-indigo-400/20 rounded-full blur-3xl -z-10 pointer-events-none"
            />
            <motion.div
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -top-10 -right-10 w-60 h-60 bg-purple-400/20 rounded-full blur-2xl -z-10 pointer-events-none"
            />
            {/* Outer Decorative Spinning Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] border border-purple-300/30 rounded-full pointer-events-none border-dashed -z-10"
            />
            {/* Main Central Illustration Container */}
            <div className="relative flex items-center justify-center w-full max-w-md lg:max-w-lg">
              {/* Floating Main Image */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 p-2"
              >
                <img
                  src="/hero-images/bg7.png"
                  alt="Hero illustration"
                  className="w-full h-auto object-contain drop-shadow-[0_20px_35px_rgba(77,14,206,0.25)] transition-transform duration-500 hover:scale-[1.02]"
                />
              </motion.div>
              {/* Floating Card 1: Top Right - Prize Pool */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.2 },
                  x: { duration: 0.8, delay: 0.2 },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
                whileHover={{ scale: 1.05 }}
                className="absolute -top-2 right-0 sm:-top-4 sm:right-2 z-20 flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 bg-white/85 backdrop-blur-xl border border-white/70 shadow-[0_10px_25px_rgba(77,14,206,0.15)] rounded-2xl cursor-pointer"
              >
                <div className="bg-amber-100 p-1.5 sm:p-2 rounded-xl text-amber-600">
                  <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-[11px] font-medium text-gray-500 uppercase tracking-wider">
                    Prize Pool
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900">
                    LKR 500,000+
                  </div>
                </div>
              </motion.div>
              {/* Floating Card 2: Top Left - Innovator Teams */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.4 },
                  x: { duration: 0.8, delay: 0.4 },
                  y: {
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  },
                }}
                whileHover={{ scale: 1.05 }}
                className="absolute top-8 left-0 sm:top-12 sm:-left-6 z-20 flex items-center gap-2.5 sm:gap-3 px-3 sm:px-3.5 py-2 sm:py-2.5 bg-white/85 backdrop-blur-xl border border-white/70 shadow-[0_10px_25px_rgba(77,14,206,0.15)] rounded-2xl cursor-pointer"
              >
                <div className="bg-purple-100 p-1.5 sm:p-2 rounded-xl text-[#4D0ECE]">
                  <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-[11px] font-medium text-gray-500 uppercase tracking-wider">
                    Teams
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900">
                    50+ Innovators
                  </div>
                </div>
              </motion.div>
              {/* Floating Card 3: Bottom Right - Dual Tracks */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, -7, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.6 },
                  y: {
                    duration: 3.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  },
                }}
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-2 right-1 sm:-bottom-4 sm:right-6 z-20 flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 bg-white/85 backdrop-blur-xl border border-white/70 shadow-[0_10px_25px_rgba(77,14,206,0.15)] rounded-2xl cursor-pointer"
              >
                <div className="bg-indigo-100 p-1.5 sm:p-2 rounded-xl text-indigo-600">
                  <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-[11px] font-medium text-gray-500 uppercase tracking-wider">
                    2 Tracks
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900">
                    School &amp; Uni
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, y: [0, 8, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.8 },
                  scale: { duration: 0.8, delay: 0.8 },
                  y: {
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  },
                }}
                whileHover={{ scale: 1.05 }}
                className="absolute bottom-6 left-0 sm:bottom-10 sm:-left-8 z-20 flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 bg-white/85 backdrop-blur-xl border border-white/70 shadow-[0_10px_25px_rgba(77,14,206,0.15)] rounded-full cursor-pointer"
              >
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-gray-800">
                  Live Mentorship
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Hero;
