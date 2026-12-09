"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useRef } from "react";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

const WORDS = ["Websites", "AI tools", "Web apps", "Landing pages", "Built in Jaipur"];

function Star() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="mx-[0.35em] inline-block h-[0.42em] w-[0.42em] align-middle" fill="currentColor">
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

// A band of type that drifts on its own and speeds up, flips and leans with your scroll.
function Row({ base, outline = false }: { base: number; outline?: boolean }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(velocity, [-2500, 2500], [10, -10]);
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    let move = dir.current * base * (delta / 1000);
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div style={{ x, skewX }} className="flex">
        {[0, 1, 2, 3].map((copy) => (
          <span
            key={copy}
            aria-hidden={copy > 0}
            style={{ whiteSpace: "nowrap" }}
            className={`display block pr-[0.35em] text-[clamp(3.5rem,10vw,9.5rem)] leading-[1.05] ${
              outline ? "text-transparent [-webkit-text-stroke:1.5px_var(--ink)]" : "text-ink"
            }`}
          >
            {WORDS.map((w) => (
              <span key={w}>
                {w}
                <Star />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="What I make" className="overflow-hidden bg-paper py-16 md:py-24">
      <Row base={-2.2} />
      <Row base={2.2} outline />
    </section>
  );
}
