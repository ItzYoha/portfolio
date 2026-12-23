"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#262626]/90 bg-[#0A0A0A]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#9F1239] via-[#E11D48] to-[#F43F5E]"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-[#F5F5F5]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#E11D48] opacity-60 transition-transform duration-300 group-hover:scale-150" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E11D48]" />
          </span>
          <span className="tracking-wider">{portfolioData.identity.monogram}</span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {portfolioData.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3.5 py-2 text-sm text-[#A3A3A3] transition-colors duration-200 hover:bg-[#141414] hover:text-[#F5F5F5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={portfolioData.identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#141414] px-3.5 py-1.5 font-mono text-xs text-[#F5F5F5] transition-colors duration-200 hover:border-[#E11D48]/60 hover:text-[#F5F5F5]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#E11D48]" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#262626] bg-[#141414] text-[#F5F5F5] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile Navigation"
            className="border-b border-[#262626] bg-[#0A0A0A]/98 px-6 pb-6 pt-3 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
              {portfolioData.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-[#A3A3A3] transition-colors hover:bg-[#141414] hover:text-[#F5F5F5]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={portfolioData.identity.resumeUrl}
                download
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-md border border-[#E11D48]/50 bg-[#E11D48]/10 px-4 py-2.5 font-mono text-xs font-medium text-[#F5F5F5]"
              >
                Download Resume
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
