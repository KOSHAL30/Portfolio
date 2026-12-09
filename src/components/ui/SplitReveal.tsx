"use client";

import { motion } from "framer-motion";

// Letters rise one after another from behind their own baseline.
export default function SplitReveal({
  text,
  delay = 0,
  stagger = 0.018,
  onMount = false,
  className = "",
}: {
  text: string;
  delay?: number;
  stagger?: number;
  onMount?: boolean;
  className?: string;
}) {
  const trigger = onMount
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-60px" } };
  let n = 0;

  return (
    <motion.span {...trigger} className={className} aria-label={text} transition={{ staggerChildren: stagger, delayChildren: delay }}>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden className="inline-block whitespace-nowrap overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          {word.split("").map((ch) => (
            <motion.span
              key={n++}
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: "110%" },
                visible: { y: "0%", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
              }}
            >
              {ch}
            </motion.span>
          ))}
          {"\u00a0"}
        </span>
      ))}
    </motion.span>
  );
}
