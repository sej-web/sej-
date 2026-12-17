import React from 'react';
import { ArrowDown, ArrowRight, ShieldCheck, Sparkles, Zap } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onNavigatePath: (path: string) => void;
  isArticleOpen?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onNavigatePath, isArticleOpen = false }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigatePath(path);
  };

  return (
    <section
      data-section="hero"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-10 overflow-hidden bg-[#0B0D0C]"
    >
      {/* Background Image with High-Contrast Dark Gradient & Vignette */}
      <figure className="absolute inset-0 z-0 m-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=75"
          alt="Athletes and commercial weight racks inside FORGE, a premier gym in Lower Parel, Mumbai"
          className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-[1.18] scale-105 transition-transform duration-1000 ease-out"
          loading="eager"
          width={1600}
          height={900}
        />
        {/* Editorial gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0C] via-[#0B0D0C]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D0C] via-[#0B0D0C]/70 to-transparent" />
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      </figure>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-10 md:py-16">
        <div className="max-w-4xl">
          {/* Top Status Tag */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#151817]/90 border border-[#2B302D] mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#C8FF35] animate-ping" />
            <span className="text-[11px] font-mono tracking-widest text-[#E9E5DC] font-semibold uppercase">
              Flagship Gym in Lower Parel • Mumbai
            </span>
            <span className="text-[#87908A] text-xs">|</span>
            <span className="text-[11px] text-[#C8FF35] font-semibold flex items-center gap-1">
              <Zap className="w-3 h-3" /> 24/7 Access Active
            </span>
          </div>

          {/* Master H1 Headline leading with main keyword (swaps to p if article H1 is open) */}
          {isArticleOpen ? (
            <p className="text-4xl sm:text-6xl lg:text-[78px] font-heading font-extrabold tracking-[-0.04em] leading-[0.95] text-[#E9E5DC] uppercase mb-6 text-balance">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8FF35] via-[#e2ff84] to-[#C8FF35]">
                GYM IN LOWER PAREL
              </span>{' '}
              <br />
              BUILT FOR THE BODY THAT BUILDS YOUR LIFE.
            </p>
          ) : (
            <h1 className="text-4xl sm:text-6xl lg:text-[78px] font-heading font-extrabold tracking-[-0.04em] leading-[0.95] text-[#E9E5DC] uppercase mb-6 text-balance">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8FF35] via-[#e2ff84] to-[#C8FF35]">
                GYM IN LOWER PAREL
              </span>{' '}
              <br />
              BUILT FOR THE BODY THAT BUILDS YOUR LIFE.
            </h1>
          )}

          {/* Answer-first Subheading */}
          <p className="text-lg sm:text-xl md:text-2xl text-[#87908A] font-normal leading-relaxed max-w-2xl mb-10">
            FORGE Athletic Club is an 18,000 sq ft gym in Lower Parel, Mumbai offering Olympic strength training, HIIT and yoga classes, CSCS coaching, cedar saunas, and authentic supplements under ₹1,000.
          </p>

          {/* Primary Action Links & CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="/classes"
              onClick={(e) => handleLinkClick(e, '/classes')}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#C8FF35] text-[#0B0D0C] font-heading font-bold text-sm tracking-wider uppercase rounded-full hover:bg-[#b8f020] hover:shadow-[0_0_30px_rgba(200,255,53,0.35)] transition-all duration-200 active:scale-95 group"
            >
              <span>VIEW CLASSES</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-[#454D48] text-[#E9E5DC] font-heading font-bold text-sm tracking-wider uppercase rounded-full hover:border-[#C8FF35] hover:text-[#C8FF35] hover:bg-[#151817]/60 transition-all duration-200"
            >
              <span>START YOUR JOURNEY</span>
            </button>
          </div>

          {/* Quick Internal Links & Confidence */}
          <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-[#87908A]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C8FF35]" />
              <span>Complimentary 1-on-1 coach onboarding</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C8FF35]" />
              <span>No lock-in contracts & instant pauses</span>
            </div>
            <a
              href="/journal"
              onClick={(e) => handleLinkClick(e, '/journal')}
              className="text-[#C8FF35] hover:underline font-mono"
            >
              Read Training, Protein & Yoga Guides →
            </a>
          </div>
        </div>
      </div>

      {/* Descriptive Caption Under Hero Image + Bottom Viewport Info Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-3">
        <p className="text-[11px] font-mono text-[#87908A]">
          Pictured: FORGE gym in Lower Parel main training floor — calibrated Olympic racks, turf lanes, and strength bay in Mumbai.
        </p>
        <div className="pt-4 border-t border-[#1C201E] flex items-center justify-between text-xs font-mono text-[#87908A]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[#E9E5DC] font-bold">MUMBAI HQ</span>
            </div>
            <span className="hidden sm:inline text-[#404642]">|</span>
            <span className="hidden sm:inline">OPEN DAILY 05:30 — 23:00</span>
          </div>

          <a
            href="/training"
            onClick={(e) => handleLinkClick(e, '/training')}
            className="flex items-center gap-2 hover:text-[#C8FF35] transition-colors py-1 group"
          >
            <span className="tracking-widest uppercase">EXPLORE</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce group-hover:text-[#C8FF35]" />
          </a>
        </div>
      </div>
    </section>
  );
};
