"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, Terminal, User } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { IsometricHeroBg } from "@/components/IsometricHeroBg";
import TechText from "@/components/TechText";

export function HeroSection() {
  const { identity } = portfolioData;

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-[#262626]/80 pt-24 pb-20 lg:min-h-screen lg:pt-28 lg:pb-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-[#9F1239]/12 blur-[140px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-12 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)] lg:hidden"
        aria-hidden="true"
      >
        <div className="mx-auto max-w-xl translate-y-12 scale-110">
          <IsometricHeroBg />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#262626] bg-[#141414]/90 px-3.5 py-1.5 font-mono text-xs text-[#A3A3A3]"
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-[#E11D48]" />
              <span className="inline-flex items-center gap-1 text-[#F5F5F5]">
                <MapPin className="h-3 w-3 text-[#E11D48]" />
                {identity.location}
              </span>
              <span className="text-[#404040]" aria-hidden="true">
                |
              </span>
              <span>{identity.careerFocus}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex justify-center"
            >
              <div className="group relative h-32 w-32 shrink-0 sm:h-40 sm:w-40">
                <div
                  className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-br from-[#E11D48]/50 via-[#9F1239]/20 to-transparent opacity-80 blur-md transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 border-[#262626] bg-[#141414] ring-2 ring-[#E11D48]/40">
                  {identity.profileImage ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={identity.profileImage}
                      alt={identity.fullName}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1A1A1A] to-[#0E0E0E] text-[#A3A3A3]">
                      <User className="h-11 w-11 text-[#E11D48]/85 sm:h-14 sm:w-14" />
                      <span className="mt-1.5 font-mono text-[10px] tracking-[0.2em] text-[#737373]">
                        PHOTO
                      </span>
                    </div>
                  )}
                </div>
                <span
                  className="absolute bottom-2 right-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#141414]"
                  aria-hidden="true"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E11D48]" />
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="sr-only">{identity.fullName}</h1>

              <div className="relative -ml-[5%] h-[92px] w-[105%] sm:h-[112px] lg:h-[124px]">
                <TechText
                  text={identity.fullName}
                  fontWeight={600}
                  fontSize={72}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                  fontFamily=""
                  letterSpacing={-0.05}
                  accentColor="#E11D48"
                  reach={200}
                  softness={0.7}
                  lineStyle="dashed"
                  strokeWidth={1.5}
                  speed={1}
                  bounce={0.4}
                  selection
                  labels
                  color="#F5F5F5"
                  align="left"
                  draggable
                  sweep
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 border-l-2 border-[#E11D48] pl-4 font-mono text-xs leading-relaxed text-[#D4D4D4] sm:text-[13px]"
            >
              {identity.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-[#A3A3A3] sm:text-xl"
            >
              {identity.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="group inline-flex items-center gap-2.5 rounded-lg bg-[#E11D48] px-6 py-3.5 text-sm font-medium text-[#F5F5F5] shadow-[0_12px_30px_-10px_rgba(225,29,72,0.55)] transition-colors duration-200 hover:bg-[#DC2626]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href={identity.resumeUrl}
                download
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="group inline-flex items-center gap-2.5 rounded-lg border border-[#262626] bg-[#141414] px-6 py-3.5 text-sm font-medium text-[#F5F5F5] transition-colors duration-200 hover:border-[#E11D48]/60 hover:bg-[#191919]"
              >
                <Download className="h-4 w-4 text-[#A3A3A3] transition-colors duration-200 group-hover:text-[#E11D48]" />
                <span>Download Resume</span>
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-10 hidden items-center gap-2 font-mono text-[11px] text-[#737373] lg:inline-flex"
            >
              <Terminal className="h-3.5 w-3.5 text-[#E11D48]" />
              <span>Drag or click letters in my name · Hover graph nodes to inspect subsystems</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-6 lg:block"
          >
            <IsometricHeroBg />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
