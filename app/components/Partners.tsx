"use client";

import React, { useRef, useEffect, useState } from "react";

/* ─── Partner Data ───────────────────────────────────────────────────────── */
type Tier = "title" | "gold" | "silver" | "community";

interface Partner {
  name: string;
  logo?: string; // path to /public image — optional, falls back to initials
  url?: string;
  tier: Tier;
  tagline?: string;
}

const partners: Partner[] = [
  /* ── Title Sponsor ── */
  {
    name: "ECSC University of Kelaniya",
    tier: "title",
    tagline: "Founding organiser & title sponsor",
    url: "https://ecsc.kln.ac.lk",
  },

  /* ── Gold Sponsors ── */
  {
    name: "TechCorp Lanka",
    tier: "gold",
    tagline: "Empowering the next generation",
    url: "#",
  },
  {
    name: "Innova Solutions",
    tier: "gold",
    tagline: "Innovation without limits",
    url: "#",
  },

  /* ── Silver Sponsors ── */
  { name: "DigitalEdge", tier: "silver", url: "#" },
  { name: "CloudBase LK", tier: "silver", url: "#" },
  { name: "ByteCraft", tier: "silver", url: "#" },
  { name: "StartupHub", tier: "silver", url: "#" },

  /* ── Community Partners ── */
  { name: "IEEE Student Branch", tier: "community" },
  { name: "Google Developer Group", tier: "community" },
  { name: "Mozilla Sri Lanka", tier: "community" },
  { name: "HackerSpace Colombo", tier: "community" },
  { name: "Open Source LK", tier: "community" },
];

/* ─── Tier Config (Theme Colors: Purple & White) ───────────────────────── */
const tierConfig: Record<
  Tier,
  {
    label: string;
    accent: string;
    bg: string;
    border: string;
    logoSize: string;
    textSize: string;
    badgeBg: string;
    badgeText: string;
  }
> = {
  title: {
    label: "Title Sponsor",
    accent: "#4D0ECE",
    bg: "bg-gradient-to-br from-purple-50/80 to-white",
    border: "border-purple-200",
    logoSize: "w-24 h-24",
    textSize: "text-xl font-heading",
    badgeBg: "bg-[#4D0ECE]",
    badgeText: "text-white",
  },
  gold: {
    label: "Gold Sponsors",
    accent: "#4D0ECE",
    bg: "bg-gradient-to-br from-purple-50/40 to-white",
    border: "border-purple-150 border-purple-200/80",
    logoSize: "w-16 h-16",
    textSize: "text-base font-heading",
    badgeBg: "bg-[#4D0ECE]",
    badgeText: "text-white",
  },
  silver: {
    label: "Silver Sponsors",
    accent: "#4D0ECE",
    bg: "bg-white",
    border: "border-purple-100 hover:border-purple-200",
    logoSize: "w-12 h-12",
    textSize: "text-sm font-heading",
    badgeBg: "bg-purple-600",
    badgeText: "text-white",
  },
  community: {
    label: "Community Partners",
    accent: "#4D0ECE",
    bg: "bg-white",
    border: "border-purple-100 hover:border-purple-200",
    logoSize: "w-10 h-10",
    textSize: "text-xs font-heading",
    badgeBg: "bg-purple-600",
    badgeText: "text-white",
  },
};

/* ─── Initials Logo Fallback ─────────────────────────────────────────────── */
function InitialsLogo({
  name,
  size,
  color = "#4D0ECE",
}: {
  name: string;
  size: string;
  color?: string;
}) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={`${size} rounded-2xl flex items-center justify-center font-extrabold tracking-tight select-none border border-purple-100`}
      style={{
        background: "rgba(77, 14, 206, 0.08)",
        color: color,
        fontSize: "clamp(10px,2.5vw,20px)",
      }}
    >
      {initials}
    </div>
  );
}

/* ─── Partner Card ───────────────────────────────────────────────────────── */
function PartnerCard({
  partner,
  index,
  visible,
}: {
  partner: Partner;
  index: number;
  visible: boolean;
}) {
  const cfg = tierConfig[partner.tier];
  const Wrapper = partner.url ? "a" : "div";

  return (
    <Wrapper
      href={partner.url}
      target={partner.url && partner.url !== "#" ? "_blank" : undefined}
      rel="noopener noreferrer"
      className={`group flex flex-col items-center gap-3 p-6 rounded-2xl border ${cfg.bg} ${cfg.border} shadow-sm hover:shadow-xl hover:border-purple-300 transition-all duration-300 hover:-translate-y-1 cursor-default`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${index * 0.06}s, transform 0.5s ease ${index * 0.06}s, box-shadow 0.2s, translate 0.2s`,
      }}
    >
      {/* Logo or initials */}
      {partner.logo ? (
        <img
          src={partner.logo}
          alt={partner.name}
          className={`${cfg.logoSize} object-contain`}
        />
      ) : (
        <InitialsLogo
          name={partner.name}
          size={cfg.logoSize}
          color={cfg.accent}
        />
      )}

      {/* Name */}
      <p
        className={`font-bold text-center text-gray-900 ${cfg.textSize} leading-snug group-hover:text-[#4D0ECE] transition-colors`}
      >
        {partner.name}
      </p>

      {/* Tagline */}
      {partner.tagline && (
        <p className="text-[11px] text-gray-500 text-center leading-relaxed">
          {partner.tagline}
        </p>
      )}
    </Wrapper>
  );
}

/* ─── Tier Row ───────────────────────────────────────────────────────────── */
function TierSection({
  tier,
  items,
  visible,
  baseIndex,
}: {
  tier: Tier;
  items: Partner[];
  visible: boolean;
  baseIndex: number;
}) {
  const cfg = tierConfig[tier];

  const gridCols: Record<Tier, string> = {
    title: "grid-cols-1 max-w-sm mx-auto",
    gold: "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto",
    silver: "grid-cols-2 sm:grid-cols-4",
    community: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
  };

  return (
    <div className="mb-14">
      {/* Tier label */}
      <div className="flex items-center gap-3 mb-6">
        <span
          className={`px-3.5 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase font-heading ${cfg.badgeBg} ${cfg.badgeText}`}
        >
          {cfg.label}
        </span>
        <div className="flex-1 h-px bg-purple-100" />
      </div>

      <div className={`grid gap-4 ${gridCols[tier]}`}>
        {items.map((p, i) => (
          <PartnerCard
            key={p.name}
            partner={p}
            index={baseIndex + i}
            visible={visible}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── Infinite Logo Ticker ───────────────────────────────────────────────── */
function LogoTicker({ items }: { items: Partner[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden relative w-full mt-4">
      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-white to-transparent" />

      <div
        className="flex gap-8 w-max"
        style={{ animation: "tickerScroll 28s linear infinite" }}
      >
        {doubled.map((p, i) => {
          const cfg = tierConfig[p.tier];
          return (
            <div
              key={`${p.name}-${i}`}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-purple-100 bg-white shadow-sm flex-shrink-0 hover:border-purple-200 transition-colors"
            >
              <InitialsLogo name={p.name} size="w-7 h-7" color={cfg.accent} />
              <span className="text-xs font-semibold text-gray-700 whitespace-nowrap">
                {p.name}
              </span>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes tickerScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────────────────────── */
const Partners = () => {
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
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const byTier = (tier: Tier) => partners.filter((p) => p.tier === tier);

  const titleItems = byTier("title");
  const goldItems = byTier("gold");
  const silverItems = byTier("silver");
  const communityItems = byTier("community");

  return (
    <section
      id="partners"
      ref={sectionRef}
      className="w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-20 relative overflow-hidden font-sans bg-white"
    >
      {/* Ambient purple background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full blur-3xl opacity-[0.08]"
        style={{
          background: "radial-gradient(circle,#4D0ECE,transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[320px] h-[320px] rounded-full blur-3xl opacity-[0.06]"
        style={{
          background: "radial-gradient(circle,#7C3AED,transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* ── Header ── */}
        <div
          className="flex flex-col items-center text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 px-4 py-2 rounded-full mb-5">
            <span className="w-2 h-2 rounded-full bg-[#4D0ECE] animate-pulse" />
            <span className="text-xs font-semibold text-[#4D0ECE] tracking-widest uppercase font-heading">
              Partners & Sponsors
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-[-0.03em] leading-tight mb-4 font-heading">
            Backed by the <span className="text-[#4D0ECE]">Best</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl leading-relaxed">
            The Launchpad 2K26 is made possible by an incredible community of
            sponsors, industry partners, and organisations who believe in the
            next generation of innovators.
          </p>
        </div>

        {/* ── Tier Sections ── */}
        <TierSection
          tier="title"
          items={titleItems}
          visible={visible}
          baseIndex={0}
        />
        <TierSection
          tier="gold"
          items={goldItems}
          visible={visible}
          baseIndex={titleItems.length}
        />
        <TierSection
          tier="silver"
          items={silverItems}
          visible={visible}
          baseIndex={titleItems.length + goldItems.length}
        />
        <TierSection
          tier="community"
          items={communityItems}
          visible={visible}
          baseIndex={titleItems.length + goldItems.length + silverItems.length}
        />

        {/* ── Ticker ── */}
        <div
          className="mt-4"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.6s ease 0.8s",
          }}
        >
          <p className="text-center text-xs text-purple-600 uppercase tracking-widest font-semibold mb-5 font-heading">
            Our full partner network
          </p>
          <LogoTicker items={partners} />
        </div>

        {/* ── Become a Sponsor CTA ── */}
        <div
          className="mt-16 flex justify-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.6s ease 1s",
          }}
        >
          <div className="flex flex-col sm:flex-row items-center gap-5 bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl px-8 py-6 shadow-sm max-w-xl w-full">
            <div className="flex-1 text-center sm:text-left">
              <p className="text-base font-bold text-gray-900 font-heading mb-1">
                Interested in sponsoring?
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Partner with The Launchpad and connect your brand with Sri
                Lanka&apos;s brightest student innovators.
              </p>
            </div>
            <a
              href="mailto:ecsc@kln.ac.lk"
              className="flex-shrink-0 px-6 py-3 bg-[#4D0ECE] text-white text-sm font-semibold rounded-xl hover:bg-purple-800 transition-colors shadow-md shadow-purple-200 whitespace-nowrap font-heading"
            >
              Get in Touch →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
