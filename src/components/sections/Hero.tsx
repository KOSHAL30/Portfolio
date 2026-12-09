"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";
import SplitReveal from "@/components/ui/SplitReveal";
import { siteData } from "@/data/siteData";
import { INTRO_DELAY } from "@/lib/intro";

const Ring3D = dynamic(() => import("@/components/three/Ring3D"), { ssr: false });
const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const { hero } = siteData;
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  // The hero is pinned for a long scroll: the camera glides into the ring of screens.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const textY = useTransform(scrollYProgress, [0, 0.35], ["0%", "-30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const canvasOpacity = useTransform(scrollYProgress, [0.6, 0.72], [1, 0.16]);
  const lineOpacity = useTransform(scrollYProgress, [0.64, 0.74], [0, 1]);
  const lineY = useTransform(scrollYProgress, [0.64, 0.8], ["30px", "0px"]);

  const rise = {
    hidden: { opacity: 0, y: 16 },
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: INTRO_DELAY + 0.7 + i * 0.08, ease: EASE } }),
  };

  return (
    <section id="home" ref={ref} className="relative h-[230svh] bg-paper">
      <div className="sticky top-0 h-[100svh] min-h-[640px] overflow-hidden">
      {/* Soft floor light under the ring */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[28%] mx-auto h-[45%] w-[70%] rounded-[50%] bg-white/70 blur-3xl" />

      <motion.div
        className="absolute inset-0"
        style={{ opacity: canvasOpacity }}
        initial={{ scale: 1.08, filter: "blur(12px)" }}
        animate={{ scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.8, delay: INTRO_DELAY, ease: EASE }}
      >
        <Ring3D progress={scrollYProgress} still={!!reduceMotion} />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 pb-10 md:grid-cols-12 md:items-end md:gap-10 md:px-10 md:pb-14"
      >
        <h1 className="display text-[clamp(2.5rem,5.4vw,5.5rem)] text-ink md:col-span-8">
          <SplitReveal text={hero.title} onMount delay={INTRO_DELAY + 0.15} />
        </h1>
        <div className="flex flex-col gap-6 md:col-span-4 md:pb-1.5">
          <motion.p custom={0} variants={rise} initial="hidden" animate="visible" className="max-w-[34ch] text-[17px] leading-relaxed text-ink-2">
            {hero.subtitle}
          </motion.p>
          <motion.div custom={1} variants={rise} initial="hidden" animate="visible" className="pointer-events-auto flex flex-wrap items-center gap-3">
            <a href={hero.ctaLink} className="group inline-flex items-center gap-3 rounded-full bg-ink py-3.5 pl-6 pr-5 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-ink/85">
              {hero.ctaText}
              <svg aria-hidden className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
            </a>
            <a href="#projects" className="rounded-full border border-ink/25 bg-paper/60 px-6 py-3.5 text-[15px] text-ink backdrop-blur-sm transition-colors duration-300 hover:border-ink">
              See the work
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: INTRO_DELAY + 1.4 }}
        className="pointer-events-none absolute right-5 top-24 hidden text-sm text-ink-3 md:right-10 md:block"
      >
        Click a site to open it
      </motion.p>

      <motion.p
        style={{ opacity: lineOpacity, y: lineY }}
        className="display pointer-events-none absolute inset-x-5 top-1/2 mx-auto max-w-[18ch] -translate-y-1/2 text-center text-[clamp(2rem,4.4vw,4.25rem)] text-ink"
      >
        Every site here was designed and built by one person.
      </motion.p>
      </div>
    </section>
  );
}
