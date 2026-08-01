"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#aboutlaunchpad" },
  { label: "Categories", href: "#categories" },
  { label: "Prizes", href: "#prizes" },
  { label: "Contact Us", href: "#contact" },
  { label: "Project Phases", href: "#phases" },
  { label: "Register ", href: "#register" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="sticky top-6 z-50 w-full px-4 sm:px-6 lg:px-10">
      <header
        className="
          max-w-[95%] lg:max-w-7xl mx-auto w-full
          rounded-[22px] 
          border border-white/70
          bg-white/45
          backdrop-blur-3xl
          shadow-[0_16px_36px_rgba(77,14,206,0.12),0_4px_16px_rgba(0,0,0,0.04),inset_0_1px_1.5px_rgba(255,255,255,0.95)]
          ring-1 ring-black/5
          transition-all duration-300
        "
        style={{ WebkitBackdropFilter: "blur(32px) saturate(180%)" }}
      >
        <div className="px-6 h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/logo.png"
              alt="Launch Pad logo"
              width={170}
              height={36}
              className="object-contain transition-transform duration-300 hover:scale-105"
              priority
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="
                  group relative px-3.5 py-1.5 rounded-xl
                  text-sm font-semibold text-gray-800
                  hover:text-[#4D0ECE] hover:bg-white/70
                  border border-transparent hover:border-white/80
                  shadow-none hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)]
                  transition-all duration-200 flex items-center justify-center
                "
              >
                <span>{link.label}</span>
                {/* Subtle animated underline indicator */}
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#4D0ECE] rounded-full transition-all duration-300 group-hover:w-2/5 opacity-0 group-hover:opacity-100" />
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/signup"
              className="
                text-sm font-bold text-white
                bg-[#4D0ECE] hover:bg-purple-700
                transition-all duration-200
                px-5 py-2 rounded-xl
                shadow-[0_4px_16px_rgba(77,14,206,0.35),inset_0_1px_1px_rgba(255,255,255,0.4)]
                hover:shadow-[0_6px_22px_rgba(77,14,206,0.5)]
                hover:-translate-y-0.5
                inline-flex items-center justify-center
              "
            >
              Launch
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2.5 rounded-xl bg-white/50 border border-white/60 hover:bg-white/80 text-gray-700 transition-colors shadow-xs"
            aria-label="Toggle menu"
            type="button"
          >
            <span
              className={`block w-5 h-0.5 bg-[#4D0ECE] transition-transform duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-[#4D0ECE] transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-[#4D0ECE] transition-transform duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div
            className="md:hidden border-t border-white/50 px-5 py-4 flex flex-col gap-1.5 bg-white/70 backdrop-blur-3xl rounded-b-[22px]"
            style={{ WebkitBackdropFilter: "blur(32px) saturate(180%)" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold text-gray-800 hover:text-[#4D0ECE] hover:bg-white/80 px-3 py-2 rounded-xl transition-all"
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-white/50 my-1" />

            <Link
              href="/signup"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-bold text-white bg-[#4D0ECE] hover:bg-purple-700 px-4 py-2.5 rounded-xl text-center shadow-md transition-colors"
            >
              Launch
            </Link>
          </div>
        )}
      </header>
    </div>
  );
};

export default Navbar;
