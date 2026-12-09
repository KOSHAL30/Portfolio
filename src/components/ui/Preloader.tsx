"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { PRELOADER_HOLD_MS, PRELOADER_EXIT_S } from "@/lib/intro";

// A pale title card: the name sets, a hairline runs, then the card lifts away.
export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsLoading(false), PRELOADER_HOLD_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: PRELOADER_EXIT_S, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[99999] bg-paper-2 text-ink flex flex-col items-center justify-center"
          aria-hidden
        >
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-110%", transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] } }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="display text-4xl md:text-6xl"
            >
              Koshal Joshi
            </motion.p>
          </div>
          <div className="mt-8 h-px w-40 bg-ink/10 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: PRELOADER_HOLD_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
              className="h-full w-full origin-left bg-ink/60"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
