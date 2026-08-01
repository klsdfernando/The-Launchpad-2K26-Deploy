"use client";

import React, { useRef, useEffect, useState } from "react";
import { Target, MessageSquare, Lightbulb, Cog, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

/* ─── Data ──────────────────────────────────────────────────────────────── */
const phases = [
  {
    number: "01",
    heading: "CONCEPT",
    description:
      "Define the core problem you are solving. Validate your idea through research, competitor analysis, and early user interviews to ensure product-market fit.",
    Icon: Target,
  },
  {
    number: "02",
    heading: "COMMUNICATION",
    description:
      "Align your team and stakeholders. Establish clear channels, set expectations, document requirements, and schedule regular syncs to keep everyone on the same page.",
    Icon: MessageSquare,
  },
  {
    number: "03",
    heading: "BUDGET",
    description:
      "Plan your resources and finances. Break down costs into categories, allocate funds per milestone, and set contingency buffers to keep the project financially healthy.",
    Icon: Lightbulb,
  },
  {
    number: "04",
    heading: "DEVELOPMENT",
    description:
      "Build iteratively in sprints. Write clean, tested code, conduct regular code reviews, and ship working increments to gather real feedback as early as possible.",
    Icon: Cog,
  },
  {
    number: "05",
    heading: "RESULTS",
    description:
      "Launch, measure, and iterate. Track KPIs against your initial goals, gather user feedback post-launch, and document learnings to continuously improve the product.",
    Icon: CheckCircle2,
  },
];

/* Custom hook for scroll intersection */
function useScrollPop(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

const PhasesTimeline = () => {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollPop(0.1);

  return (
    <section
      id="phases"
      ref={sectionRef}
      className="w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-16 bg-white relative overflow-hidden font-sans"
    >
      {/* Background Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-200/25 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-100/40 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div
          className="flex flex-col items-center text-center mb-16 sm:mb-24 transition-all duration-700"
          style={{
            opacity: sectionVisible ? 1 : 0,
            transform: sectionVisible ? "translateY(0) scale(1)" : "translateY(30px) scale(0.95)",
          }}
        >
          <div className="inline-flex items-center gap-2 bg-purple-100/80 border border-purple-200 px-4 py-2 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#4D0ECE]" />
            <span className="text-xs font-semibold text-[#4D0ECE] tracking-widest uppercase font-heading">
              New Project Process
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4 font-heading">
            Project <span className="text-[#4D0ECE]">Phases</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-xl leading-relaxed">
            A structured five-step roadmap — from initial concept to final results — engineered for precision, clarity, and success.
          </p>
        </div>

        {/* Desktop View (Horizontal / Zigzag Flow with Scroll Pop-Up) */}
        <div className="hidden lg:block relative mb-12">
          {/* Desktop Connecting Line */}
          <div
            className="absolute top-[85px] left-[8%] right-[8%] h-1 rounded-full bg-purple-100 overflow-hidden z-0"
          >
            <div
              className="h-full bg-gradient-to-r from-[#4D0ECE] via-purple-500 to-[#4D0ECE] transition-all duration-1000 ease-out"
              style={{
                width: sectionVisible ? "100%" : "0%",
              }}
            />
          </div>

          <div className="grid grid-cols-5 gap-4 relative z-10">
            {phases.map((phase, index) => {
              const isEven = index % 2 === 1;
              const Icon = phase.Icon;
              const delayMs = index * 150 + 200;

              return (
                <div
                  key={phase.number}
                  className={`flex flex-col items-center transition-all ${
                    isEven ? "mt-24" : "mt-0"
                  }`}
                  style={{
                    opacity: sectionVisible ? 1 : 0,
                    transform: sectionVisible
                      ? "translateY(0) scale(1)"
                      : "translateY(50px) scale(0.8)",
                    transition: `opacity 0.6s ease ${delayMs}ms, transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) ${delayMs}ms`,
                  }}
                >
                  {/* Circle Step indicator on line */}
                  <div className="relative group">
                    <div className="absolute -inset-1 rounded-2xl bg-purple-400/30 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-14 h-14 rounded-2xl bg-white border-2 border-[#4D0ECE] shadow-lg shadow-purple-200/60 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#4D0ECE] transition-all duration-300">
                      <Icon className="w-6 h-6 text-[#4D0ECE] group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="w-full bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all duration-300 group hover:-translate-y-2 flex flex-col items-center text-center">
                    <span className="text-3xl font-extrabold text-[#4D0ECE] font-heading mb-1 tracking-tight">
                      {phase.number}
                    </span>
                    <h3 className="text-xs font-bold text-gray-900 tracking-wider uppercase font-heading mb-3">
                      {phase.heading}
                    </h3>
                    <div className="w-8 h-0.5 bg-purple-200 group-hover:w-12 group-hover:bg-[#4D0ECE] transition-all duration-300 mb-3" />
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet View (Vertical Connected Timeline with Pop-Up Animations) */}
        <div className="lg:hidden relative pl-6 sm:pl-10 pr-2">
          {/* Vertical Connecting Line */}
          <div className="absolute top-4 bottom-8 left-[23px] sm:left-[39px] w-1 bg-purple-100 rounded-full overflow-hidden">
            <div
              className="w-full bg-gradient-to-b from-[#4D0ECE] via-purple-400 to-purple-200 transition-all duration-1000 ease-out"
              style={{
                height: sectionVisible ? "100%" : "0%",
              }}
            />
          </div>

          <div className="flex flex-col gap-8">
            {phases.map((phase, index) => {
              const Icon = phase.Icon;
              const delayMs = index * 120 + 150;

              return (
                <div
                  key={phase.number}
                  className="relative flex items-start gap-4 sm:gap-6 group"
                  style={{
                    opacity: sectionVisible ? 1 : 0,
                    transform: sectionVisible
                      ? "translateX(0) scale(1)"
                      : "translateX(-30px) scale(0.85)",
                    transition: `opacity 0.5s ease ${delayMs}ms, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${delayMs}ms`,
                  }}
                >
                  {/* Timeline Icon Node */}
                  <div className="relative z-10 flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white border-2 border-[#4D0ECE] shadow-md shadow-purple-100 flex items-center justify-center group-hover:bg-[#4D0ECE] transition-colors duration-300">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#4D0ECE] group-hover:text-white transition-colors duration-300" />
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 bg-white/90 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-purple-100 shadow-sm hover:shadow-lg hover:border-purple-300 transition-all duration-300 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#4D0ECE] font-heading">
                        {phase.number}
                      </span>
                      <span className="text-xs font-bold text-gray-900 tracking-wider uppercase font-heading bg-purple-50 border border-purple-100 px-3 py-1 rounded-full">
                        {phase.heading}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-2">
                      {phase.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Process Summary Pill */}
        <div
          className="mt-16 flex justify-center"
          style={{
            opacity: sectionVisible ? 1 : 0,
            transform: sectionVisible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.9)",
            transition: "all 0.6s ease 800ms",
          }}
        >
          <div className="inline-flex items-center gap-3 bg-purple-50/90 border border-purple-200 px-6 py-3 rounded-full text-xs font-semibold text-gray-700 shadow-sm hover:shadow-md hover:border-purple-300 transition-all cursor-default">
            <span className="px-2.5 py-0.5 rounded-full bg-[#4D0ECE] text-white text-[11px] font-bold">
              5 Steps
            </span>
            <ChevronRight className="w-4 h-4 text-purple-400" />
            <span>Ready to turn your idea into a product?</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhasesTimeline;
