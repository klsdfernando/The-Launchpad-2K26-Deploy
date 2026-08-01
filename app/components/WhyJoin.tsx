"use client";

import React from "react";
import { Lightbulb, Rocket, Globe, Cpu } from "lucide-react";
import GradientWave from "./GradientWave";

interface Objective {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const joinObjectives: Objective[] = [
  {
    id: 1,
    title: "Ideas to Impact",
    description:
      "Inspire students and innovators to turn creative ideas into practical solutions through technology and entrepreneurship.",
    icon: <Lightbulb className="w-6 h-6 text-indigo-600" />,
  },
  {
    id: 2,
    title: "Accelerate Innovation Development",
    description:
      "Support participants in refining their ideas and prototypes into practical, user-focused solutions with real-world potential.",
    icon: <Rocket className="w-6 h-6 text-indigo-600" />,
  },
  {
    id: 3,
    title: "Solve Real-World Challenges",
    description:
      "Provide a platform for innovators to develop practical solutions to real-world problems while connecting with industry professionals, mentors, and potential collaborators.",
    icon: <Globe className="w-6 h-6 text-indigo-600" />,
  },
  {
    id: 4,
    title: "Drive Meaningful Innovation",
    description:
      "Empower participants to leverage technology and innovation to create impactful solutions for real-world challenges and contribute to sustainable development.",
    icon: <Cpu className="w-6 h-6 text-indigo-600" />,
  },
];

const WhyJoinLaunchpad: React.FC = () => {
  return (
    <section
      id="whyjoin"
      className="relative w-full py-20 bg-white rounded-6xl bg-cover bg-center bg-no-repeat bg-fixed"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Why Join The
            <span className="relative inline-block animate-bounce">
              <span className="bg-[#4D0ECE] bg-clip-text text-transparent">
                &nbsp;&nbsp; Launchpad?
              </span>
            </span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-lg text-gray-600 font-light leading-7">
            Bridge the gap between academic theory and real-world impact by
            building the technology of tomorrow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {joinObjectives.map((objective) => (
            <div
              key={objective.id}
              className="group flex flex-col gap-4 p-6 rounded-2xl bg-white/50 backdrop-blur-md border border-white/60 hover:border-purple-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                {objective.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 font-heading mb-1">
                  {objective.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {objective.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <GradientWave top={false} invert={false} />
    </section>
  );
};

export default WhyJoinLaunchpad;
