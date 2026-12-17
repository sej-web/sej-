import React, { useState } from 'react';
import { ArrowUpRight, Instagram, Youtube, Linkedin, Check, Phone } from 'lucide-react';

interface FooterProps {
  onNavigatePath: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePath }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigatePath(path);
  };

  return (
    <footer className="bg-[#0B0D0C] border-t border-[#1C201E] pt-20 pb-28 md:pb-16 text-[#87908A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Massive Branding & Tagline */}
        <div className="border-b border-[#1C201E] pb-16 mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="font-heading text-6xl sm:text-8xl lg:text-[110px] font-extrabold tracking-tighter text-[#E9E5DC] leading-none uppercase inline-block hover:text-white transition-colors"
              >
                FORGE<span className="text-[#C8FF35]">.</span>
              </a>
              <p className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-wider text-[#E9E5DC] mt-4">
                GYM IN LOWER PAREL · TRAIN WITH PURPOSE.
              </p>
            </div>

            {/* Newsletter form */}
            <div className="max-w-md w-full">
              <span className="text-xs font-mono uppercase text-[#E9E5DC] tracking-widest block mb-2 font-bold">
                THE FORGE DISPATCH
              </span>
              <p className="text-xs text-[#87908A] mb-4">
                Weekly biomechanics research, mobility breakdowns, and member benchmarks. Zero promotional fluff.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 text-xs font-mono text-[#C8FF35] bg-[#151817] p-3 rounded-full border border-[#2B302D]">
                  <Check className="w-4 h-4" />
                  <span>You are on the dispatch list. First drop lands Monday.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work or personal email"
                    className="flex-1 px-4 py-3 bg-[#151817] border border-[#2B302D] focus:border-[#C8FF35] rounded-full text-xs text-[#E9E5DC] placeholder-[#505753] focus:outline-none font-mono"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#C8FF35] text-[#0B0D0C] font-heading font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-[#b8f020] transition-colors"
                  >
                    JOIN
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Links Grid (Internal Clean URLs + Verified Outbound Authority Links) */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16 text-xs font-mono">
          {/* Internal Club Links */}
          <div>
            <span className="text-[#E9E5DC] font-bold uppercase tracking-widest block mb-4">
              CLUB
            </span>
            <ul className="space-y-2.5">
              <li><a href="/training" onClick={(e) => handleLinkClick(e, '/training')} className="hover:text-[#C8FF35] transition-colors">Training Paths</a></li>
              <li><a href="/classes" onClick={(e) => handleLinkClick(e, '/classes')} className="hover:text-[#C8FF35] transition-colors">Class Schedule</a></li>
              <li><a href="/coaches" onClick={(e) => handleLinkClick(e, '/coaches')} className="hover:text-[#C8FF35] transition-colors">Performance Coaches</a></li>
              <li><a href="/equipment" onClick={(e) => handleLinkClick(e, '/equipment')} className="hover:text-[#C8FF35] transition-colors">Facility Arsenal</a></li>
              <li><a href="/supplements" onClick={(e) => handleLinkClick(e, '/supplements')} className="hover:text-[#C8FF35] transition-colors">Supplements Under ₹1,000</a></li>
              <li><a href="/memberships" onClick={(e) => handleLinkClick(e, '/memberships')} className="hover:text-[#C8FF35] transition-colors">Membership Plans</a></li>
            </ul>
          </div>

          {/* Journal & Research Links (Internal + Outbound) */}
          <div>
            <span className="text-[#E9E5DC] font-bold uppercase tracking-widest block mb-4">
              JOURNAL & SCIENCE
            </span>
            <ul className="space-y-2.5">
              <li><a href="/journal/strength-training" onClick={(e) => handleLinkClick(e, '/journal/strength-training')} className="hover:text-[#C8FF35] transition-colors">Strength Training Guide</a></li>
              <li><a href="/journal/protein-intake" onClick={(e) => handleLinkClick(e, '/journal/protein-intake')} className="hover:text-[#C8FF35] transition-colors">Protein Intake Guide</a></li>
              <li><a href="/journal/yoga-recovery" onClick={(e) => handleLinkClick(e, '/journal/yoga-recovery')} className="hover:text-[#C8FF35] transition-colors">Yoga & Recovery Loop</a></li>
              <li>
                <a href="https://www.acsm.org" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8FF35] transition-colors inline-flex items-center gap-1">
                  <span>ACSM Strength Standards</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0177-8" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8FF35] transition-colors inline-flex items-center gap-1">
                  <span>ISSN Protein Research</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.health.harvard.edu/staying-healthy/the-physical-benefits-of-yoga" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8FF35] transition-colors inline-flex items-center gap-1">
                  <span>Harvard Health Yoga</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2">
            <span className="text-[#E9E5DC] font-bold uppercase tracking-widest block mb-4">
              LOWER PAREL CLUB FLOOR
            </span>
            <p className="text-[#87908A] leading-relaxed mb-4">
              Unit 4B, The Foundry Mills, Senapati Bapat Marg, Lower Parel, Mumbai, Maharashtra 400013
            </p>
            <p className="text-[#E9E5DC]">
              Monday — Sunday: <span className="text-[#C8FF35]">05:30 — 23:00</span>
            </p>
            <p className="text-[#87908A] mt-1">
              Performance Members: 24/7 RFID Turnstile Ingress ·{' '}
              <a
                href="https://maps.google.com/?q=Lower+Parel+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C8FF35] hover:underline"
              >
                Open Google Maps Directions
              </a>
            </p>
            <div className="mt-4 pt-4 border-t border-[#1C201E]">
              <span className="text-[#87908A] block text-[11px] mb-1 uppercase font-bold">Direct Membership & Purchase Sales:</span>
              <a
                href="tel:+919987684057"
                className="text-[#C8FF35] hover:underline font-bold text-sm flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 99876 84057</span>
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <span className="text-[#E9E5DC] font-bold uppercase tracking-widest block mb-4">
              COMMUNITY
            </span>
            <div className="space-y-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#C8FF35] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>INSTAGRAM</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#C8FF35] transition-colors"
              >
                <Youtube className="w-4 h-4" />
                <span>YOUTUBE</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#C8FF35] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LINKEDIN</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Clean Links */}
        <div className="pt-8 border-t border-[#1C201E] flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#58615B] gap-4">
          <p>© {new Date().getFullYear()} FORGE ATHLETIC CLUB LOWER PAREL. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <a href="/beginners" onClick={(e) => handleLinkClick(e, '/beginners')} className="hover:text-[#87908A]">Beginner Onboarding</a>
            <a href="/corporate" onClick={(e) => handleLinkClick(e, '/corporate')} className="hover:text-[#87908A]">Corporate Wellness</a>
            <a href="/location" onClick={(e) => handleLinkClick(e, '/location')} className="hover:text-[#87908A]">Club Location & Hours</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
