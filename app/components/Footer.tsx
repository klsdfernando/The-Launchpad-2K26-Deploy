"use client";

import React from "react";
import FireflyParticles from "./FireflyParticles";

const Footer = () => {
  return (
    // Wrapping container with a subtle background to highlight the white card design
    <div
      className="bg-transparent min-h-3/6 p-4 md:p-10 flex items-center justify-left font-sans"
      style={{
        backgroundImage: "url(/bg_gradient.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: 1,
      }}
    >
      {/* Main Footer Card */}
      <div className="bg-white rounded-[2rem] w-full max-w-svw p-8 lg:p-12 shadow-sm flex flex-col gap-12">
        {/* Top Section: Branding, Newsletter, and Links */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
          {/* Left Column: Logo & Newsletter */}
          <div className="flex flex-col gap-6 lg:max-w-[320px]">
            {/* Logo */}
            <div className="items-start ml-0 place-content-start -left-5">
              <img className="self-start" src="/logo.png" />
            </div>

            {/* Newsletter Subscription */}
            <div className="flex flex-col gap-4 mt-2">
              <p className="text-[13px] font-medium text-gray-800">
                Sign up to receive Launchpad updates.
              </p>

              <form
                className="flex items-center bg-gray-50 rounded-full p-1 border border-gray-100"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter you email"
                  className="bg-transparent outline-none px-4 py-2 w-full text-[13px] text-gray-800 placeholder-gray-400"
                />
                <button
                  type="submit"
                  className="bg-[#0b1324] text-white px-6 py-2 rounded-full text-[13px] font-medium hover:bg-gray-800 transition-colors whitespace-nowrap"
                >
                  Submit
                </button>
              </form>

              <p className="text-[11px] text-gray-400 leading-relaxed pr-4">
                By subscribing you agree to with our Privacy Policy and provide
                consent to receive updates from our club.
              </p>
            </div>
          </div>

          {/* Right Column: Navigation Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-6 w-full">
            {/* Nav Column 2 */}
            <div className="flex flex-col gap-4">
              <h4 className="text-[13px] font-medium text-gray-800">Learn</h4>
              <ul className="flex flex-col gap-3 text-[12px] text-gray-500">
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    Prizes
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    Procedure
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    Sponsoring
                  </a>
                </li>
              </ul>
            </div>

            {/* Nav Column 3 */}
            <div className="flex flex-col gap-4">
              <h4 className="text-[13px] font-medium text-gray-800">About</h4>
              <ul className="flex flex-col gap-3 text-[12px] text-gray-500">
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    What is Launchpad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    About ECSC
                  </a>
                </li>
              </ul>
            </div>

            {/* Nav Column 4 */}
            <div className="flex flex-col gap-4">
              <h4 className="text-[13px] font-medium text-gray-800">Support</h4>
              <ul className="flex flex-col gap-3 text-[12px] text-gray-500">
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    FAQ's
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Nav Column 5 */}
            <div className="flex flex-col gap-4">
              <h4 className="text-[13px] font-medium text-gray-800">Legal</h4>
              <ul className="flex flex-col gap-3 text-[12px] text-gray-500">
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="border-t border-gray-100 pt-6 flex items-center justify-center">
          <p className="text-[11px] text-gray-500">
            © 2026 Electronics and Computer Science Club. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
