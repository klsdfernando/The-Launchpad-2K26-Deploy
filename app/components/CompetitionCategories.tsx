"use client";

import React from 'react';
import { Code, Cpu, Leaf, ShieldAlert, School, GraduationCap } from 'lucide-react';
import FireflyParticles from './FireflyParticles';

// Define the structure for our "Competition Categories" items
interface Category {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

// Placeholder data: Replace these with the exact categories from your PDF
const competitionCategories: Category[] = [
  {
    id: 1,
    title: "School Category",
    description: "Secondary school students and emerging junior tech innovators nationwide. Nurturing original curiosity, basic technical problem-solving, and foundational presentation confidence.",
    icon: <School className="w-10 h-10 text-indigo-600" />,
  },
  {
    id: 2,
    title: "University Category",
    description: "Undergraduates from technical universities, institutes, and higher education campuses. Rigid validation of full-stack engineering architectures, Artificial Intelligence of Things (AIoT) software modules and operational business logic.",
    icon: <GraduationCap className="w-10 h-10 text-indigo-600" />,
  },
];

const CompetitionCategories: React.FC = () => {
  return (
    <section id="categories" className="relative w-full py-24 overflow-hidden">

        <FireflyParticles />
      
      <svg
        className="absolute inset-0 z-0 h-full w-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* The rectangle shape that inherits the gradient fill */}
        <rect width="100%" height="100%" fill="url(#wave-gradient)" />
      </svg>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Competition
            <span className="bg-[#4D0ECE] bg-clip-text text-transparent">
                  &nbsp;
                  Categories
                </span>
          </h2>
          <p className="mt-6 max-w-2xl font-light mx-auto text-lg text-gray-600 leading-7">
            To ensure equitable judging benchmarks, structured evaluation, and tailored mentorship, the competition tracks are split into two distinct parallel streams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
          {competitionCategories.map((category) => (
            <div 
              key={category.id} 
              className="flex flex-col bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-8 hover:bg-white hover:border-indigo-300 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl hover:cursor-pointer group"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50/80 mb-6 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                {category.title}
              </h3>
              <p className="text-slate-600 leading-relaxed flex-grow text-sm">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompetitionCategories;