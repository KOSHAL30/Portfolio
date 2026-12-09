"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type Mode = "idle" | "link" | "view" | "open";
const LABEL: Record<Mode, string> = { idle: "", link: "", view: "View", open: "Open" };
const SIZE: Record<Mode, number> = { idle: 10, link: 40, view: 92, open: 92 };

// A small ink dot that trails the pointer, swells over links and names what a click does.
export default function Cursor() {
  const [mode, setMode] = useState<Mode>("idle");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    document.documentElement.classList.add("has-cursor");
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      const fromCanvas = document.body.dataset.cursor as Mode | undefined;
      if (fromCanvas) return setMode(fromCanvas);
      const tagged = t?.closest?.("[data-cursor]")?.getAttribute("data-cursor") as Mode | null;
      if (tagged) return setMode(tagged);
      setMode(t?.closest?.("a, button, input, textarea, label") ? "link" : "idle");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  const size = SIZE[mode];

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="cursor-dot pointer-events-none fixed left-0 top-0 z-[200]"
    >
      <motion.div
        animate={{ width: size, height: size, x: -size / 2, y: -size / 2, backgroundColor: mode === "link" ? "rgba(17,17,17,0)" : "rgba(17,17,17,1)", borderColor: "rgba(17,17,17,1)" }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="flex items-center justify-center rounded-full border"
      >
        <AnimatePresence>
          {LABEL[mode] && (
            <motion.span
              key={mode}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="text-sm font-medium text-paper"
            >
              {LABEL[mode]}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
