// components/About.tsx
"use client";
import { Rocket, Users, Trophy, Globe, Lightbulb, Star } from "lucide-react";

const stats = [
  { value: "500+", label: "Participants" },
  { value: "50+", label: "Teams Competing" },
  { value: "3", label: "Competition Tracks" },
  { value: "LKR 500K+", label: "Prize Pool" },
];

const features = [
  {
    icon: Lightbulb,
    title: "Ideate",
    description:
      "Develop your idea from scratch with structured workshops and mentoring sessions designed to sharpen your concept.",
  },
  {
    icon: Rocket,
    title: "Build",
    description:
      "Prototype real solutions with the guidance of industry professionals and access to cutting-edge tools.",
  },
  {
    icon: Users,
    title: "Collaborate",
    description:
      "Work in interdisciplinary teams of up to 5 members — school and university students together.",
  },
  {
    icon: Globe,
    title: "Exhibit",
    description:
      "Showcase your project to a live audience of judges, investors, and fellow innovators at our grand finale.",
  },
  {
    icon: Trophy,
    title: "Win",
    description:
      "Compete for cash prizes, trophies, and recognition on a national stage — plus invaluable real-world experience.",
  },
  {
    icon: Star,
    title: "Grow",
    description:
      "Connect with Sri Lanka's brightest minds and build a network that lasts well beyond the competition.",
  },
];

const timeline = [
  { phase: "Registration", date: "Aug 2026", desc: "Sign up your team online." },
  { phase: "Idea Submission", date: "Sep 2026", desc: "Submit your project concept for review." },
  { phase: "Mentoring Camp", date: "Oct 2026", desc: "Workshop sessions with industry mentors." },
  { phase: "Prototype Round", date: "Nov 2026", desc: "Build and submit a working prototype." },
  { phase: "Grand Finale", date: "Dec 2026", desc: "Pitch live and exhibit your product." },
];

const About = () => {
  return (
    <section id="about" className="w-full py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
      {/* Subtle decorative blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl" />

      <div className="max-w-[95%] lg:max-w-7xl mx-auto relative z-10">
        {/* Section heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-100 border border-purple-200 rounded-full px-4 py-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#4D0ECE] animate-pulse" />
            <span className="text-xs font-semibold text-[#4D0ECE] tracking-wide uppercase">
              About The Launchpad
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 font-heading mb-4">
            Where Ideas Become{" "}
            <span className="text-[#4D0ECE]">Reality</span>
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-600 leading-relaxed">
            The Launchpad is Sri Lanka's premier student tech &amp; entrepreneurship
            competition, run by the Electronics and Computer Science Club (ECSC) at
            the University of Kelaniya. We empower the next generation of builders,
            makers, and visionaries.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center py-8 px-4 rounded-2xl bg-white/60 backdrop-blur border border-purple-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-3xl sm:text-4xl font-extrabold text-[#4D0ECE] font-heading">
                {s.value}
              </span>
              <span className="mt-1 text-xs sm:text-sm text-gray-500 font-medium text-center">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex flex-col gap-4 p-6 rounded-2xl bg-white/50 backdrop-blur-md border border-white/60 hover:border-purple-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                <Icon className="w-6 h-6 text-[#4D0ECE]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 font-heading mb-1">
                  {title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-heading mb-2">
            Competition Timeline
          </h3>
          <p className="text-sm text-gray-500">Key milestones for The Launchpad 2K26</p>
        </div>

        <ol className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-4 max-w-5xl mx-auto">
          {/* Connecting line (desktop) */}
          <div className="hidden sm:block absolute top-5 left-8 right-8 h-1 bg-purple-100 rounded-full z-0 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-300 via-[#4D0ECE] to-purple-300 w-full animate-pulse" />
          </div>

          {timeline.map((item, i) => (
            <li
              key={item.phase}
              className="relative z-10 flex flex-row sm:flex-col items-center sm:text-center w-full sm:w-1/5 gap-4 sm:gap-0 group"
            >
              {/* Mobile connector line */}
              {i < timeline.length - 1 && (
                <div className="sm:hidden absolute left-5 top-10 bottom-[-1.5rem] w-0.5 bg-gradient-to-b from-[#4D0ECE] to-purple-100 z-0" />
              )}

              {/* Circle */}
              <div className="w-10 h-10 rounded-full bg-[#4D0ECE] flex items-center justify-center shadow-md shadow-purple-300 sm:mb-3 relative z-10 group-hover:scale-115 group-hover:bg-purple-800 transition-all duration-300 flex-shrink-0">
                <span className="text-white text-xs font-bold">{i + 1}</span>
              </div>

              <div className="flex flex-col sm:items-center">
                <span className="text-[11px] font-semibold text-[#4D0ECE] bg-purple-100 rounded-full px-3 py-0.5 mb-1 w-max">
                  {item.date}
                </span>
                <h4 className="text-sm font-bold text-gray-900 font-heading group-hover:text-[#4D0ECE] transition-colors">{item.phase}</h4>
                <p className="text-xs text-gray-500 mt-0.5 max-w-[140px] sm:max-w-[120px]">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default About;
