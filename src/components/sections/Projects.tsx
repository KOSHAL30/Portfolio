"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { siteData } from "@/data/siteData";

type Project = (typeof siteData.projects)[number];
const pad = (n: number) => String(n).padStart(2, "0");

// One card on the horizontal track. Its turn, depth and lift come from how far
// it sits from the centre of the screen, so the row reads like a cover flow.
function Card({ project, index, count, progress }: { project: Project; index: number; count: number; progress: MotionValue<number> }) {
  const centre = index / (count - 1);
  const span = 1 / (count - 1);
  // d: signed distance from centre, in cards, clamped to one card either side.
  // Computed in a function so offsets never leave 0-1 for the first and last card.
  const dist = (p: number) => Math.max(-1, Math.min(1, (p - centre) / span));
  const rotateY = useTransform(progress, (p) => -dist(p) * 24);
  const scale = useTransform(progress, (p) => 1 - Math.abs(dist(p)) * 0.16);
  const z = useTransform(progress, (p) => -Math.abs(dist(p)) * 120);
  const imageX = useTransform(progress, (p) => `${-dist(p) * 8}%`);
  const detail = useTransform(progress, (p) => Math.max(0, 1 - Math.abs(dist(p)) / 0.45));

  return (
    <motion.article
      style={{ rotateY, scale, z }}
      className="relative w-[82vw] shrink-0 md:w-[58vw] lg:w-[52vw]"
      data-cursor="view"
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title}, open the live site`}
        className="group relative block aspect-[16/10] overflow-hidden rounded-2xl bg-ink/5 shadow-[0_50px_90px_-50px_rgba(17,17,17,0.65)]"
      >
        <motion.div style={{ x: imageX }} className="absolute -inset-x-[9%] inset-y-0">
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
            <Image src={project.image} alt={`${project.title} website, first screen`} fill sizes="(max-width: 768px) 90vw, 60vw" className="object-cover object-top" />
          </div>
        </motion.div>
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-ink/10" />
      </a>

      <motion.div style={{ opacity: detail }} className="mt-6 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h3 className="text-2xl font-medium tracking-[-0.02em] md:text-[32px]">{project.title}</h3>
          <p className="mt-1 text-[15px] font-medium md:text-base" style={{ color: project.deep }}>{project.category}</p>
          <p className="mt-3 hidden max-w-[52ch] text-[15px] leading-relaxed text-ink-2 md:block">{project.description}</p>
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/visit mt-1 inline-flex shrink-0 items-center gap-2 rounded-full py-2.5 pl-4 pr-3.5 text-[15px] font-medium text-white transition-[filter] duration-300 hover:brightness-125"
          style={{ backgroundColor: project.deep }}
        >
          Visit
          <svg aria-hidden className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/visit:-translate-y-0.5 group-hover/visit:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
        </a>
      </motion.div>
    </motion.article>
  );
}

export default function Projects() {
  const { projects } = siteData;
  const count = projects.length;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // Pinned: vertical scroll drives the track sideways.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Track: first card centred at 0, last card centred at 1. Card width + gap, in vw.
  const x = useTransform(scrollYProgress, (p) => `calc(${-p * (count - 1)} * (var(--card) + var(--gap)))`);
  const bg = useTransform(scrollYProgress, projects.map((_, i) => i / (count - 1)), projects.map((p) => p.tint));
  const bar = useTransform(scrollYProgress, [0, 1], [1 / count, 1]);

  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.round(p * (count - 1))));

  return (
    <motion.section id="projects" ref={ref} style={{ backgroundColor: bg, height: `${count * 85}vh` }} className="relative">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between gap-6 px-5 pt-24 md:px-10 md:pt-28">
          <h2 className="display text-[clamp(2.2rem,4.6vw,4.25rem)]">Selected work</h2>
          <div className="flex items-center gap-4 pb-2">
            <span className="font-mono text-sm tabular-nums text-ink-3" aria-live="polite">
              {pad(active + 1)} / {pad(count)}
            </span>
            <span className="relative hidden h-px w-28 bg-ink/15 sm:block">
              <motion.span style={{ scaleX: bar }} className="absolute inset-0 origin-left bg-ink" />
            </span>
          </div>
        </div>

        <div
          className="relative flex flex-1 items-center [--card:82vw] [--gap:6vw] md:[--card:58vw] md:[--gap:5vw] lg:[--card:52vw]"
          style={{ perspective: "1600px" }}
        >
          <motion.div
            style={{ x, gap: "var(--gap)", paddingLeft: "calc((100vw - var(--card)) / 2)", transformStyle: "preserve-3d" }}
            className="flex items-start"
          >
            {projects.map((p, i) => (
              <Card key={p.id} project={p} index={i} count={count} progress={scrollYProgress} />
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
