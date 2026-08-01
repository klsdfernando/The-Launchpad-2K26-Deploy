"use client";

import React, { useState } from 'react';
import { Trophy, Medal, Award, HeartHandshake } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FireflyParticles from './FireflyParticles';

// Define the structure for our "Prizes" items
interface Prize {
  id: number;
  title: string;
  money: string;
  colorClass: string;
  bgClass: string;
  icon: React.ReactNode;
}

const universityPrizes: Prize[] = [
  {
    id: 1,
    title: "Winner",
    money: "LKR 60,000",
    colorClass: "text-yellow-500",
    bgClass: "bg-yellow-50/80 group-hover:bg-yellow-100",
    icon: <Trophy className="w-12 h-12 text-yellow-500" />,
  },
  {
    id: 2,
    title: "1st Runner-up",
    money: "LKR 40,000",
    colorClass: "text-slate-400",
    bgClass: "bg-slate-50/80 group-hover:bg-slate-100",
    icon: <Medal className="w-12 h-12 text-slate-400" />,
  },
  {
    id: 3,
    title: "2nd Runner-up",
    money: "LKR 25,000",
    colorClass: "text-amber-700",
    bgClass: "bg-amber-50/80 group-hover:bg-amber-100",
    icon: <Award className="w-12 h-12 text-amber-700" />,
  }
];

const schoolPrizes: Prize[] = [
  {
    id: 1,
    title: "Winner",
    money: "LKR 30,000",
    colorClass: "text-yellow-500",
    bgClass: "bg-yellow-50/80 group-hover:bg-yellow-100",
    icon: <Trophy className="w-12 h-12 text-yellow-500" />,
  },
  {
    id: 2,
    title: "1st Runner-up",
    money: "LKR 20,000",
    colorClass: "text-slate-400",
    bgClass: "bg-slate-50/80 group-hover:bg-slate-100",
    icon: <Medal className="w-12 h-12 text-slate-400" />,
  },
  {
    id: 3,
    title: "2nd Runner-up",
    money: "LKR 15,000",
    colorClass: "text-amber-700",
    bgClass: "bg-amber-50/80 group-hover:bg-amber-100",
    icon: <Award className="w-12 h-12 text-amber-700" />,
  }
];

const mostPopular = {
  title: "Most Popular Team",
  money: "LKR 10,000",
  description: "Recognizes the team with the highest verified social media engagement.",
  icon: <HeartHandshake className="w-12 h-12 text-pink-500" />,
  bgClass: "bg-pink-50/80 group-hover:bg-pink-100",
};

const Prizes: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'university' | 'school'>('university');
  const [direction, setDirection] = useState(0);

  const handleTabChange = (newTab: 'university' | 'school') => {
    if (newTab === activeTab) return;
    
    // If going from university -> school, we slide left (direction 1)
    // If going from school -> university, we slide right (direction -1)
    const newDirection = newTab === 'school' ? 1 : -1;
    setDirection(newDirection);
    setActiveTab(newTab);
  };

  const slideVariants = {
    initial: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 30,
        opacity: { duration: 0.2 },
      },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 30,
        opacity: { duration: 0.2 },
      },
    }),
  };

  return (
    <section id="prizes" className="relative w-full py-24 overflow-hidden">
        <FireflyParticles />
      
      <svg
        className="absolute inset-0 z-0 h-full w-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <rect width="100%" height="100%" fill="url(#wave-gradient)" />
      </svg>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Prizes
          </h2>
          <p className="max-w-2xl font-light mx-auto text-lg text-gray-600 leading-7">
            In addition to the best opportunity of meeting professionals in the industry, teams will get rewards for their performances.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white/50 backdrop-blur-md border border-slate-200 rounded-full p-1 shadow-sm relative">
            {/* Animated Tab Background Indicator */}
            <motion.div 
              className="absolute top-1 bottom-1 w-[184px] bg-indigo-600 rounded-full shadow-md z-0"
              initial={false}
              animate={{
                x: activeTab === 'university' ? 0 : 184
              }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
            
            <button
              onClick={() => handleTabChange('university')}
              className={`relative z-10 w-[184px] py-3 rounded-full text-sm font-semibold transition-colors duration-300 ${
                activeTab === 'university'
                  ? 'text-white'
                  : 'text-slate-600 hover:text-indigo-600'
              }`}
            >
              University Category
            </button>
            <button
              onClick={() => handleTabChange('school')}
              className={`relative z-10 w-[184px] py-3 rounded-full text-sm font-semibold transition-colors duration-300 ${
                activeTab === 'school'
                  ? 'text-white'
                  : 'text-slate-600 hover:text-indigo-600'
              }`}
            >
              School Category
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="mb-16 min-h-[300px] relative">
          <AnimatePresence mode="wait" custom={direction}>
            {activeTab === 'university' ? (
              <motion.div 
                key="university"
                custom={direction}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {universityPrizes.map((prize) => (
                  <div 
                    key={prize.id} 
                    className="flex flex-col bg-white/80 backdrop-blur-md items-center border border-slate-200 rounded-3xl p-8 hover:bg-white hover:border-indigo-300 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl hover:cursor-pointer group"
                  >
                    <div className={`flex items-center justify-center w-24 h-24 rounded-2xl ${prize.bgClass} mb-6 group-hover:scale-110 transition-all duration-300`}>
                      <div className="group-hover:animate-bounce">
                        {prize.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {prize.title}
                    </h3>
                    <p className={`${prize.colorClass} font-black text-3xl leading-relaxed flex-grow`}>
                      {prize.money}
                    </p>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="school"
                custom={direction}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {schoolPrizes.map((prize) => (
                  <div 
                    key={prize.id} 
                    className="flex flex-col bg-white/80 backdrop-blur-md items-center border border-slate-200 rounded-3xl p-8 hover:bg-white hover:border-indigo-300 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl hover:cursor-pointer group"
                  >
                    <div className={`flex items-center justify-center w-24 h-24 rounded-2xl ${prize.bgClass} mb-6 group-hover:scale-110 transition-all duration-300`}>
                       <div className="group-hover:animate-bounce">
                        {prize.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {prize.title}
                    </h3>
                    <p className={`${prize.colorClass} font-black text-3xl leading-relaxed flex-grow`}>
                      {prize.money}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Most Popular Team */}
        <div className="flex justify-center">
          <div className="flex flex-col md:flex-row items-center bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-8 md:p-10 hover:bg-white hover:border-pink-300 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl hover:cursor-pointer group max-w-3xl w-full">
            <div className={`flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full ${mostPopular.bgClass} mb-6 md:mb-0 md:mr-8 flex-shrink-0 group-hover:scale-110 transition-all duration-300`}>
              <div className="group-hover:animate-pulse">
                {mostPopular.icon}
              </div>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {mostPopular.title}
              </h3>
              <p className="text-pink-500 font-black text-3xl mb-4">
                {mostPopular.money}
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                {mostPopular.description}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Prizes;