"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { INTRO_DELAY } from "@/lib/intro";

const LINKS = [
  { id: "projects", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
] as const;

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/koushal-joshi-222692377" },
  { label: "Instagram", href: "https://www.instagram.com/koshal__joshi__06?stkn=MWFzazEwZnl6NDhtNA==" },
  { label: "WhatsApp", href: "https://wa.me/" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const mid = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= mid && r.bottom > mid) current = id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: INTRO_DELAY + 0.4, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500 border-b ${
          scrolled ? "bg-paper/80 backdrop-blur-xl border-line py-3" : "bg-transparent border-transparent py-5 md:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
          <a href="#home" className="text-[15px] font-medium tracking-tight text-ink" aria-label="Koshal Joshi, back to top">
            Koshal Joshi
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "true" : undefined}
                    className={`relative block px-3.5 py-2 text-sm transition-colors duration-300 ${
                      active === link.id ? "text-ink" : "text-ink-3 hover:text-ink"
                    }`}
                  >
                    {link.label}
                    {active === link.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3.5 -bottom-0.5 h-px bg-ink"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-[background-color,transform] duration-300 hover:bg-ink/85 active:scale-[0.98]"
            >
              Start a project
            </a>
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden rounded-full border border-line px-4 py-2 text-sm text-ink"
              aria-expanded={isOpen}
              aria-controls="site-menu"
            >
              Menu
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex flex-col bg-paper-2 px-5 pb-8 pt-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-medium tracking-tight">Koshal Joshi</span>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-line px-4 py-2 text-sm"
                autoFocus
              >
                Close
              </button>
            </div>

            <nav aria-label="Menu" className="my-auto">
              <ul className="flex flex-col gap-2">
                {LINKS.map((link, i) => (
                  <li key={link.id} className="overflow-hidden">
                    <motion.a
                      href={`#${link.id}`}
                      onClick={() => setIsOpen(false)}
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: EASE }}
                      className="display block text-6xl"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-4 border-t border-line pt-6 text-sm text-ink-2">
              <a href="mailto:koshalj08@gmail.com" className="text-ink">koshalj08@gmail.com</a>
              <div className="flex gap-5">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
