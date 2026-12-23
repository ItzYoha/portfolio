"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import TechText from "@/components/TechText";
import { portfolioData } from "@/data/portfolio";

export function ContactFooter() {
  const { contact, identity } = portfolioData;
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = identity.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 2600);
  }, [identity.email]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <>
      <section id="contact" className="relative py-24 lg:py-32">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#9F1239]/10 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="card-surface overflow-hidden rounded-2xl p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="mb-2 flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-[#A3A3A3] uppercase">
                  <span className="font-medium text-[#E11D48]">
                    {contact.index}
                  </span>
                  <span className="h-px w-8 bg-[#262626]" aria-hidden="true" />
                  <span>SECTION</span>
                </div>

                <h2 className="sr-only">Get In Touch — {contact.headline}</h2>
                <div className="relative -ml-[5%] h-[78px] w-[105%] max-w-xl sm:h-[92px] lg:h-[102px]">
                  <TechText
                    text="Get In Touch"
                    fontWeight={600}
                    fontSize={62}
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

                <p className="mt-2 text-xl font-semibold tracking-[-0.025em] text-[#F5F5F5] sm:text-2xl">
                  {contact.headline}
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                  {contact.subcopy}
                </p>
              </div>

              <div className="flex flex-col gap-3.5 lg:col-span-5">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="group inline-flex flex-1 items-center justify-center gap-2.5 rounded-lg bg-[#E11D48] px-5 py-3.5 text-sm font-medium text-[#F5F5F5] shadow-[0_12px_30px_-10px_rgba(225,29,72,0.5)] transition-colors duration-200 hover:bg-[#DC2626]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${identity.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#262626] bg-[#0A0A0A] px-4 py-3.5 font-mono text-xs text-[#E5E5E5] transition-colors duration-200 hover:border-[#E11D48]/60 hover:text-[#F5F5F5]"
                    aria-label="Send email directly"
                  >
                    <Mail className="h-4 w-4 text-[#E11D48]" />
                    <span>Mail</span>
                  </a>
                </div>

                <p className="font-mono text-xs text-[#737373]">
                  {identity.email}
                </p>

                <div className="mt-2 grid grid-cols-2 gap-3">
                  <a
                    href={identity.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between rounded-lg border border-[#262626] bg-[#0A0A0A] px-4 py-3 text-sm text-[#E5E5E5] transition-colors duration-200 hover:border-[#E11D48]/60 hover:text-[#F5F5F5]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4 text-[#E11D48]" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#737373] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F5F5F5]" />
                  </a>

                  <a
                    href={identity.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between rounded-lg border border-[#262626] bg-[#0A0A0A] px-4 py-3 text-sm text-[#E5E5E5] transition-colors duration-200 hover:border-[#E11D48]/60 hover:text-[#F5F5F5]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-[#E11D48]" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#737373] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F5F5F5]" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[#262626]/80 bg-[#0A0A0A] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#737373] sm:flex-row lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono">
            <span className="text-[#F5F5F5]">{identity.monogram}</span>
            <span aria-hidden="true">/</span>
            <span>
              &copy; {new Date().getFullYear()} {identity.fullName} (
              {identity.nickname})
            </span>
          </div>

          <div className="flex items-center gap-5 font-mono">
            <span>{identity.location}</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[#A3A3A3] transition-colors hover:text-[#F5F5F5]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#E11D48]" />
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-lg border border-[#E11D48]/60 bg-[#141414] px-4 py-3 font-mono text-xs text-[#F5F5F5] shadow-[0_14px_34px_-10px_rgba(225,29,72,0.45)]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E11D48]/20 text-[#F43F5E]">
              <Check className="h-3 w-3" />
            </span>
            <span>Copied {identity.email} to clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
