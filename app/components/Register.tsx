"use client";

import React, { useState } from 'react';
import { Send, Check, ChevronRight, ChevronLeft, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import FireflyParticles from './FireflyParticles';

const guidelines = [
  "Ensure all required information is available before starting your registration.",
  "Provide accurate and up-to-date details for your team, including Leader's contact details and Team Name.",
  "Only one team member, preferably the Team Leader, is required to complete the registration on behalf of the entire team.",
  "Double-check all information before submitting, as it will be used for official communication, eligibility verification, and future competition updates."
];

const Register: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    teamLeaderName: '',
    email: '',
    contactNo: '',
    teamName: '',
    ideaInBrief: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      handleNext();
    } else {
      console.log('Registration submitted:', formData);
      // Implementation for submitting the form
    }
  };

  // Step names for progress bar
  const steps = [
    { id: 1, name: 'LEADER' },
    { id: 2, name: 'TEAM' },
    { id: 3, name: 'IDEA' }
  ];

  const slideVariants = {
    initial: { x: 50, opacity: 0 },
    animate: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { x: -50, opacity: 0, transition: { duration: 0.2 } }
  };

  return (
    <section id="register" className="relative w-full min-h-screen py-10 flex flex-col">
      
      <svg
        className="absolute inset-0 z-0 h-full w-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <rect width="100%" height="100%" fill="url(#wave-gradient)" />
      </svg>

      <div className="relative z-10 w-full max-w-7xl mx-auto my-auto flex flex-col">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Multi-step Form */}
          <div className="lg:col-span-7 xl:col-span-8 bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm relative overflow-y-auto overflow-x-hidden min-h-[450px] lg:min-h-[600px] flex flex-col">
            
            {/* Header */}
            <div className="text-center mb-8 md:mb-10">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                Launchpad 2026 Registration
              </h2>
              <p className="text-xs md:text-sm font-semibold text-indigo-600 uppercase tracking-widest">
                INTER-UNIVERSITY STARTUP CHALLENGE
              </p>
            </div>

            {/* Progress Stepper */}
            <div className="relative flex justify-between items-center mb-10 md:mb-12 w-full max-w-md mx-auto">
              {/* Background & Progress Line wrapper (centers dynamically behind 40px wide icons) */}
              <div className="absolute left-5 right-5 top-5 -translate-y-1/2 h-[2px] bg-slate-200 -z-10 rounded-full">
                <div 
                  className="absolute left-0 top-0 h-full bg-indigo-600 transition-all duration-500 ease-in-out rounded-full"
                  style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                ></div>
              </div>

              {steps.map((step) => (
                <div key={step.id} className="flex flex-col items-center">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 shadow-sm border-2 ${
                      currentStep > step.id 
                        ? 'bg-indigo-600 border-indigo-600 text-white' 
                        : currentStep === step.id 
                        ? 'bg-white border-indigo-600 text-indigo-600 ring-4 ring-indigo-100' 
                        : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                  </div>
                  <span className={`mt-3 text-[10px] md:text-xs font-bold tracking-wider ${
                    currentStep >= step.id ? 'text-slate-900' : 'text-slate-400'
                  }`}>
                    {step.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Form Content Wrapper */}
            <div className="flex-grow flex flex-col">
              <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto my-auto py-2">
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <motion.div key="step1" variants={slideVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
                      <h3 className="text-lg md:text-xl font-bold text-slate-900 text-center mb-4 md:mb-6">Leader Details</h3>
                      
                      <div className="flex flex-col space-y-2">
                        <label htmlFor="teamLeaderName" className="text-sm font-semibold text-slate-900">
                          Team Leader Name
                        </label>
                        <input
                          type="text"
                          id="teamLeaderName"
                          name="teamLeaderName"
                          value={formData.teamLeaderName}
                          onChange={handleChange}
                          required
                          placeholder="Enter leader's full name"
                          className="w-full px-4 py-3 bg-white/50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all duration-300 text-slate-900 placeholder-slate-400"
                        />
                      </div>
                      
                      <div className="flex flex-col space-y-2">
                        <label htmlFor="email" className="text-sm font-semibold text-slate-900">
                          Email address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="leader@example.com"
                          className="w-full px-4 py-3 bg-white/50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all duration-300 text-slate-900 placeholder-slate-400"
                        />
                      </div>

                      <div className="flex flex-col space-y-2">
                        <label htmlFor="contactNo" className="text-sm font-semibold text-slate-900">
                          Contact No.
                        </label>
                        <input
                          type="tel"
                          id="contactNo"
                          name="contactNo"
                          value={formData.contactNo}
                          onChange={handleChange}
                          required
                          placeholder="+94 7X XXX XXXX"
                          className="w-full px-4 py-3 bg-white/50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all duration-300 text-slate-900 placeholder-slate-400"
                        />
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div key="step2" variants={slideVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
                      <h3 className="text-lg md:text-xl font-bold text-slate-900 text-center mb-4 md:mb-6">Team Identity</h3>
                      
                      <div className="flex flex-col space-y-2">
                        <label htmlFor="teamName" className="text-sm font-semibold text-slate-900">
                          Team Name
                        </label>
                        <input
                          type="text"
                          id="teamName"
                          name="teamName"
                          value={formData.teamName}
                          onChange={handleChange}
                          required
                          placeholder="Enter your team name"
                          className="w-full px-4 py-3 bg-white/50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all duration-300 text-slate-900 placeholder-slate-400"
                        />
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 3 && (
                    <motion.div key="step3" variants={slideVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
                      <h3 className="text-lg md:text-xl font-bold text-slate-900 text-center mb-4 md:mb-6">Project Idea</h3>
                      
                      <div className="flex flex-col space-y-2">
                        <label htmlFor="ideaInBrief" className="text-sm font-semibold text-slate-900">
                          Idea in brief
                        </label>
                        <textarea
                          id="ideaInBrief"
                          name="ideaInBrief"
                          value={formData.ideaInBrief}
                          onChange={handleChange}
                          required
                          rows={6}
                          placeholder="Briefly describe your project, problem statement, and proposed solution..."
                          className="w-full px-4 py-3 bg-white/50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all duration-300 text-slate-900 placeholder-slate-400 resize-none"
                        ></textarea>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form Navigation Buttons */}
                <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-4 mt-10">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-slate-600 border border-slate-300 hover:bg-slate-50 transition-colors flex justify-center items-center gap-2"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Back
                    </button>
                  ) : (
                    <div className="hidden sm:block"></div> 
                  )}
                  
                  <button
                    type="submit"
                    className="w-full sm:w-auto group relative inline-flex items-center justify-center px-6 sm:px-8 py-3 font-bold text-white transition-all duration-300 bg-indigo-600 rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 overflow-hidden"
                  >
                    <span className="relative flex items-center gap-2 text-sm sm:text-base">
                      {currentStep === 3 ? 'Complete Registration' : 'Next Step'}
                      {currentStep === 3 ? (
                        <Send className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      ) : (
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
                      )}
                    </span>
                  </button>
                </div>
              </form>
            </div>
            
          </div>

          {/* Right Column: Guidelines */}
          <div className="lg:col-span-5 xl:col-span-4 bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm relative overflow-hidden h-full">
            
            <div className="relative z-10">
              <div className="flex flex-col items-center gap-3 mb-8 md:mb-10 pb-6 border-b border-slate-200">
                <div className="flex items-center justify-center gap-2 w-full max-w-[200px]">
                   <Image src="/logo.png" alt="Launchpad Logo" width={200} height={80} className="w-full h-auto object-contain" priority />
                </div>
              </div>
              
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Info className="w-5 h-5 md:w-6 md:h-6 text-indigo-600" />
                Registration Guidelines
              </h3>
              
              <ul className="space-y-6">
                {guidelines.map((guide, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0"></div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {guide}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Register;