"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, useSyncExternalStore } from "react";
import RevealText from "@/components/ui/RevealText";
import { siteData } from "@/data/siteData";

const priceOf = (label: string) => label.replace(/^starting from\s*/i, "");
const SHADES = ["#ffffff", "#ebebe6", "#dededa"];

// Stacking only on wider screens; phones get a plain, evenly aligned list.
const MQ = "(min-width: 768px)";
const useDesktop = () =>
  useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(MQ);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(MQ).matches,
    () => true,
  );

// Cards pin one over another; each settles back and shrinks a touch as the next arrives.
function StackCard({ index, total, progress, stack }: { index: number; total: number; progress: MotionValue<number>; stack: boolean }) {
  const service = siteData.services[index];
  const targetScale = 1 - (total - index - 1) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const tilt = useTransform(progress, [index / total, 1], [0, index === total - 1 ? 0 : -2]);

  return (
    <div className={stack ? "sticky" : ""} style={stack ? { top: `calc(6.5rem + ${index * 1.6}rem)` } : undefined}>
      <motion.article
        style={{ ...(stack ? { scale, rotateX: tilt } : {}), backgroundColor: SHADES[index % SHADES.length], transformOrigin: "top center" }}
        className="mb-4 md:mb-[16vh] grid grid-cols-1 gap-8 rounded-[28px] border border-ink/[0.07] p-7 shadow-[0_-20px_60px_-40px_rgba(17,17,17,0.35)] md:grid-cols-12 md:gap-10 md:p-14"
      >
        <div className="md:col-span-6">
          <span className="font-mono text-sm tabular-nums text-ink-3">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <h3 className="display mt-6 text-[clamp(2.4rem,4.6vw,4.5rem)]">{service.title}</h3>
          <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-ink-2">{service.description}</p>
        </div>
        <div className="flex flex-col justify-between gap-10 md:col-span-5 md:col-start-8">
          <ul className="flex flex-col divide-y divide-ink/10 border-y border-ink/10">
            {service.features.map((f) => (
              <li key={f} className="flex items-center justify-between py-3 text-[15px] text-ink-2">
                {f}
                <svg aria-hidden className="h-4 w-4 text-ink/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </li>
            ))}
          </ul>
          <p>
            <span className="block text-sm text-ink-3">Starting from</span>
            <span className="display mt-1 block text-[clamp(2.2rem,3.6vw,3.25rem)] tabular-nums">{priceOf(service.price)}</span>
          </p>
        </div>
      </motion.article>
    </div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const total = siteData.services.length;
  const stack = useDesktop();

  return (
    <section id="services" className="bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-36">
        <div className="mb-12 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-12 md:items-end">
          <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)] md:col-span-7">
            <RevealText lines={["What I build"]} />
          </h2>
          <p className="max-w-[40ch] text-lg leading-relaxed text-ink-2 md:col-span-5 md:justify-self-end">
            Three ways to work together, from a single landing page to a full custom build.
          </p>
        </div>
        <div ref={ref} className="relative pb-16 md:pb-[6vh]" style={{ perspective: "1400px" }}>
          {siteData.services.map((s, i) => (
            <StackCard key={s.title} index={i} total={total} progress={scrollYProgress} stack={stack} />
          ))}
        </div>
      </div>
    </section>
  );
}
