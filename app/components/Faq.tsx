"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "Who can participate in The Launchpad 2K26?",
    answer:
      "The Launchpad is open to both school and university students across Sri Lanka. Teams of 2–5 members are eligible to participate. At least one member must be currently enrolled in a recognized school or university.",
  },
  {
    question: "What kind of projects are accepted?",
    answer:
      "We welcome tech and entrepreneurship projects across any domain — from AI/ML applications, web & mobile products, to hardware prototypes and social-impact solutions. Your project must present a real problem and a functional or well-scoped solution.",
  },
  {
    question: "Is there a registration fee?",
    answer:
      "No. Registration for The Launchpad 2K26 is completely free of charge. We believe access to opportunity should not be gated by cost.",
  },
  {
    question: "What are the competition rounds?",
    answer:
      "The competition runs in three phases: (1) Idea Submission — submit your concept for initial screening; (2) Prototype Pitch — shortlisted teams present a working demo to a panel of judges; (3) Grand Finale — top teams exhibit their products at the live showcase event.",
  },
  {
    question: "What prizes are up for grabs?",
    answer:
      "Winners receive cash prizes, certificates, mentorship from industry professionals, and exclusive opportunities for incubation support. Detailed prize breakdowns will be announced closer to the event date.",
  },
  {
    question: "Do we need a fully built product to register?",
    answer:
      "Not at all! You can start with just an idea or a concept. As the competition progresses, you will be expected to develop a prototype. Our mentors will guide you through each stage.",
  },
  {
    question: "How do we submit our project?",
    answer:
      "You can register your team and submit your project idea through the registration form on this website. You will receive a confirmation email with further instructions after submitting.",
  },
  {
    question: "Who organises The Launchpad?",
    answer:
      "The Launchpad is an initiative by the Electronics and Computer Science Club (ECSC) at the University of Kelaniya — a student-led club dedicated to fostering innovation, technology, and entrepreneurship.",
  },
];

interface FaqItemProps {
  question: string;
  answer: string;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

const FaqItem = ({
  question,
  answer,
  index,
  isOpen,
  onToggle,
}: FaqItemProps) => {
  return (
    <div
      className={`group border rounded-2xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? "border-purple-200 shadow-lg shadow-purple-100/50 bg-white"
          : "border-gray-100 bg-white/80 hover:border-purple-200 hover:shadow-md hover:bg-white"
      }`}
    >
      <button
        id={`faq-toggle-${index}`}
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 cursor-pointer select-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-4">
          <span
            className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold transition-colors duration-300 ${
              isOpen
                ? "bg-[#4D0ECE] text-white"
                : "bg-purple-50 text-[#4D0ECE] group-hover:bg-purple-100"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`text-sm sm:text-base font-semibold leading-snug transition-colors duration-200 font-heading ${
              isOpen
                ? "text-[#4D0ECE]"
                : "text-gray-800 group-hover:text-gray-900"
            }`}
          >
            {question}
          </span>
        </div>

        <span
          className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen
              ? "bg-[#4D0ECE] rotate-180"
              : "bg-gray-100 group-hover:bg-purple-50"
          }`}
        >
          <ChevronDown
            className={`w-4 h-4 transition-colors duration-300 ${
              isOpen ? "text-white" : "text-gray-500"
            }`}
          />
        </span>
      </button>

      {/* Smooth CSS Grid Height Animation */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-5 pt-0">
            <div className="pl-12">
              <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed">
                {answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-20 relative overflow-hidden font-sans"
    >
      {/* Ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[480px] h-[480px] rounded-full opacity-[0.08] blur-3xl"
        style={{
          background: "radial-gradient(circle, #4D0ECE, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full opacity-[0.06] blur-3xl"
        style={{
          background: "radial-gradient(circle, #7C3AED, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div
          className="flex flex-col items-center text-center mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 px-4 py-2 rounded-full mb-5">
            <HelpCircle className="w-4 h-4 text-[#4D0ECE]" />
            <span className="text-xs font-semibold text-[#4D0ECE] tracking-wide uppercase font-heading">
              FAQ
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-[-0.03em] leading-tight mb-4 font-heading">
            Frequently Asked{" "}
            <span className="text-[#4D0ECE]">
              Questions
            </span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl leading-relaxed">
            Everything you need to know about The Launchpad 2K26. Can&apos;t
            find the answer?{" "}
            <a
              href="mailto:ecsc@kln.ac.lk"
              className="text-[#4D0ECE] font-medium hover:underline"
            >
              Reach out to us.
            </a>
          </p>
        </div>

        {/* Two-column FAQ grid */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 items-start gap-3 lg:gap-x-6 lg:gap-y-3"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
          }}
        >
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.6s ease 0.4s",
          }}
        >
          <div className="flex items-center gap-3 bg-white border border-purple-100 shadow-sm rounded-2xl px-6 py-4">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-5 h-5 text-[#4D0ECE]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Still have questions?
              </p>
              <p className="text-xs text-gray-500">
                Our team is happy to help you out.
              </p>
            </div>
            <a
              href="mailto:ecsc@kln.ac.lk"
              className="ml-4 px-4 py-2 bg-[#4D0ECE] text-white text-xs font-semibold rounded-xl hover:bg-purple-800 transition-colors shadow-sm"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
