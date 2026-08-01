"use client";

import { useState, useEffect, useRef } from "react";
import {
  ArrowUp,
  Home,
  Info,
  Layers,
  Trophy,
  Calendar,
  UserPlus,
  Mail,
  HelpCircle,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ShortcutItem {
  label: string;
  icon: React.ElementType;
  action: () => void;
  color: string;
}

export default function AssistiveTouch() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleNavigate = (href: string) => {
    setIsOpen(false);
    if (href === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = href;
    }
  };

  const shortcuts: ShortcutItem[] = [
    {
      label: "Top",
      icon: ArrowUp,
      action: () => handleNavigate("top"),
      color: "bg-purple-100 text-[#4D0ECE] border-purple-200",
    },
    {
      label: "Home",
      icon: Home,
      action: () => handleNavigate("top"),
      color: "bg-purple-100 text-[#4D0ECE] border-purple-200",
    },
    {
      label: "About",
      icon: Info,
      action: () => handleNavigate("#about"),
      color: "bg-purple-100 text-[#4D0ECE] border-purple-200",
    },
    {
      label: "Tracks",
      icon: Layers,
      action: () => handleNavigate("#categories"),
      color: "bg-purple-100 text-[#4D0ECE] border-purple-200",
    },
    {
      label: "Prizes",
      icon: Trophy,
      action: () => handleNavigate("#prizes"),
      color: "bg-purple-100 text-[#4D0ECE] border-purple-200",
    },
    {
      label: "Timeline",
      icon: Calendar,
      action: () => handleNavigate("#phases"),
      color: "bg-purple-100 text-[#4D0ECE] border-purple-200",
    },
    {
      label: "Register",
      icon: UserPlus,
      action: () => handleNavigate("#register"),
      color: "bg-purple-100 text-[#4D0ECE] border-purple-200",
    },
    {
      label: "Contact",
      icon: Mail,
      action: () => handleNavigate("#contact"),
      color: "bg-purple-100 text-[#4D0ECE] border-purple-200",
    },
    {
      label: "FAQ",
      icon: HelpCircle,
      action: () => handleNavigate("#faq"),
      color: "bg-purple-100 text-[#4D0ECE] border-purple-200",
    },
  ];

  return (
    <div ref={menuRef} className="fixed bottom-6 right-6 z-50 select-none">
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-xs -z-10"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 30 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="absolute bottom-16 right-0 w-72 sm:w-80 bg-white/90 backdrop-blur-2xl border border-purple-100/80 rounded-3xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(77,14,206,0.2)] text-gray-900"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#4D0ECE] animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4D0ECE]">
                    Assistants
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {shortcuts.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.label}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={item.action}
                      className="flex flex-col items-center justify-center p-2.5 rounded-2xl hover:bg-purple-50/80 transition-colors group cursor-pointer"
                    >
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${item.color} mb-1.5 transition-transform group-hover:scale-105 shadow-xs`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-gray-700 group-hover:text-[#4D0ECE] transition-colors">
                        {item.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Assistive Touch Navigation Menu"
        className="relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-purple-50/90 hover:bg-purple-100 border-2 border-purple-400 shadow-[0_8px_25px_rgba(77,14,206,0.25)] transition-all cursor-pointer group"
      >
        <div className="w-6 h-6 rounded-full bg-purple-200/90 shadow-xs group-hover:bg-purple-300 transition-colors flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-[#4D0ECE]" />
        </div>
      </motion.button>
    </div>
  );
}
