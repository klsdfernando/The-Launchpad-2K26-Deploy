"use client";

import React, { useState } from 'react';
import { Mail, Phone, Send, User, MessageSquare } from 'lucide-react';
import FireflyParticles from './FireflyParticles';

const contacts = [
  {
    role: 'Senior Treasurer (ECSC)',
    name: 'Dr. Kasun Piyumal',
    phone: '+94 71 200 8778',
    email: 'kasunp@kln.ac.lk'
  },
  {
    role: 'Project Coordinator',
    name: 'Mithila Dhanundara',
    phone: '+94 70 376 6861',
    email: 'dhanund-ec23025@stu.kln.ac.lk'
  },
  {
    role: 'Partnership Coordinator',
    name: 'Ramika Thulwan',
    phone: '+94 74 264 6524',
    email: 'thulwan-ec23057@stu.kln.ac.lk'
  },
  {
    role: 'Project Coordinator',
    name: 'Mevindu Basnayake',
    phone: '+94 76 894 0393',
    email: 'basnaya-ec23048@stu.kln.ac.lk'
  }
];

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    query: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Query submitted:', formData);
    // Add logic to submit query
  };

  return (
    <section id="contact" className="relative w-full py-24 overflow-hidden bg-gray-100">
     
      
      <svg
        className="absolute inset-0 z-0 h-full w-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <rect width="100%" height="100%" fill="url(#wave-gradient)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Contact
            <span className="bg-[#4D0ECE] bg-clip-text text-transparent">
                &nbsp;
                Us
            </span>
          </h2>
          <p className="max-w-2xl font-light mx-auto text-lg text-gray-600 leading-7">
            Have a question or want to become a partner? Reach out to our team or leave a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Contact Information */}
          <div className="space-y-6">
            
            {/* General Email */}
            <div className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center space-x-4 group">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center group-hover:bg-indigo-100 transition-colors duration-300">
                <Mail className="text-indigo-600 w-7 h-7" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">General Inquiry</h3>
                <a href="mailto:contact@ecsc-uok.com" className="text-lg font-bold text-slate-900 hover:text-indigo-600 transition-colors">
                  contact@ecsc-uok.com
                </a>
              </div>
            </div>

            {/* Individual Contacts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contacts.map((contact, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <h4 className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                    {contact.role}
                  </h4>
                  <div className="flex items-center space-x-2 mb-4">
                    <User className="w-5 h-5 text-slate-400" />
                    <span className="font-bold text-slate-900">{contact.name}</span>
                  </div>
                  <div className="space-y-3">
                    <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="flex items-center space-x-3 text-slate-600 hover:text-indigo-600 transition-colors text-sm">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                        <Phone className="w-4 h-4" />
                      </div>
                      <span className="font-medium">{contact.phone}</span>
                    </a>
                    <a href={`mailto:${contact.email}`} className="flex items-center space-x-3 text-slate-600 hover:text-indigo-600 transition-colors text-sm">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                        <Mail className="w-4 h-4" />
                      </div>
                      <span className="font-medium truncate" title={contact.email}>{contact.email}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Query Form */}
          <div className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-indigo-600" />
              Send a Query
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Address */}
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
                  placeholder="name@example.com"
                  className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all duration-300 text-slate-900 placeholder-slate-400"
                />
              </div>

              {/* Query Textarea */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="query" className="text-sm font-semibold text-slate-900">
                  Your Query
                </label>
                <textarea
                  id="query"
                  name="query"
                  value={formData.query}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="How can we help you?"
                  className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all duration-300 text-slate-900 placeholder-slate-400 resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-indigo-600 rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 overflow-hidden"
                >
                  <span className="relative flex items-center gap-2">
                    Send Message
                    <Send className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
