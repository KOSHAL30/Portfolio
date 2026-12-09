"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import RevealText, { EASE_OUT_EXPO } from "@/components/ui/RevealText";
import { siteData } from "@/data/siteData";

export default function Process() {
  // A timeline rule that draws across the four steps as you reach them.
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.4 });

  return (
    <section id="process" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
      <div className="mb-14 grid grid-cols-1 gap-6 md:mb-20 md:grid-cols-12 md:items-end">
        <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)] md:col-span-7">
          <RevealText lines={["How a project runs"]} />
        </h2>
        <p className="max-w-[40ch] text-lg leading-relaxed text-ink-2 md:col-span-5 md:justify-self-end">
          Four steps, one person from first call to launch.
        </p>
      </div>

      <div ref={ref} className="relative">
        <div aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-line md:block">
          <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-ink" />
        </div>

        <ol className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-10">
          {siteData.process.map((step, i) => (
            <motion.li
              key={step.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE_OUT_EXPO }}
              className="relative border-t border-line pt-8 md:border-t-0 md:pt-10"
            >
              <span aria-hidden className="absolute -top-[3px] left-0 hidden h-[7px] w-[7px] rounded-full bg-ink md:block" />
              <span className="font-mono text-sm tabular-nums text-ink-3">Step {Number(step.step)}</span>
              <h3 className="mt-4 text-[28px] font-medium tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-ink-2">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
