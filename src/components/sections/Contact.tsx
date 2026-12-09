"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Magnetic from "@/components/ui/Magnetic";
import RevealText, { EASE_OUT_EXPO } from "@/components/ui/RevealText";

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      business: formData.get("business"),
      email: formData.get("email"),
      goal: formData.get("goal"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("https://formspree.io/f/mppqzanl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setFormState("success");
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  // The closing signature: the name rises into place as the page ends.
  const nameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: nameProgress } = useScroll({ target: nameRef, offset: ["start end", "end end"] });
  const nameY = useTransform(nameProgress, [0, 1], ["55%", "0%"]);

  const fields = [
    { id: "name", label: "Name", type: "text", placeholder: "Your name", half: true },
    { id: "business", label: "Business or project", type: "text", placeholder: "Company or venture", half: true },
    { id: "email", label: "Email", type: "email", placeholder: "name@domain.com" },
    { id: "goal", label: "What do you need?", type: "text", placeholder: "Landing page, business website, web app…" },
  ];

  const fieldClass =
    "w-full border-0 border-b border-ink/20 bg-transparent px-0 pb-3 pt-2 text-[17px] text-ink outline-none transition-colors duration-300 hover:border-ink/40 focus:border-ink focus-visible:outline-none";

  return (
    <footer id="contact" className="bg-surface">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 md:px-10 md:pt-36">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <h2 className="display text-[clamp(2.8rem,6.4vw,6rem)]">
              <RevealText lines={["Let’s build", "something."]} />
            </h2>
            <p className="mt-8 max-w-[38ch] text-lg leading-relaxed text-ink-2">
              Tell me what you&apos;re building, what you need, and where you want to go. I&apos;ll get back to you with clear next steps.
            </p>
            <a href="mailto:koshalj08@gmail.com" className="link-draw mt-8 inline-block text-xl font-medium tracking-[-0.01em] text-ink">
              koshalj08@gmail.com
            </a>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            {formState === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                className="border-t border-ink pt-8"
                role="status"
              >
                <svg aria-hidden className="mb-6 h-10 w-10 text-ink" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <motion.circle cx="20" cy="20" r="18" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease: EASE_OUT_EXPO }} />
                  <motion.path d="M13 20.5l5 5 9-10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.45, ease: EASE_OUT_EXPO }} />
                </svg>
                <h3 className="text-[28px] font-medium tracking-[-0.02em]">Message received</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-ink-2">
                  I&apos;ll read your details and get back to you shortly with next steps.
                </p>
              </motion.div>
            ) : (
              <form className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2" onSubmit={handleSubmit}>
                {fields.map((f) => (
                  <div key={f.id} className={f.half ? "" : "sm:col-span-2"}>
                    <label htmlFor={f.id} className="block text-sm text-ink-3">{f.label}</label>
                    <input id={f.id} name={f.id} type={f.type} required placeholder={f.placeholder} className={fieldClass} />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-sm text-ink-3">Message</label>
                  <textarea id="message" name="message" required rows={3} placeholder="Timeline, goals, anything useful…" className={`${fieldClass} resize-none`} />
                </div>

                {formState === "error" && (
                  <p role="alert" className="text-[15px] text-[#a32020] sm:col-span-2">
                    The message didn&apos;t send. Try again, or email koshalj08@gmail.com directly.
                  </p>
                )}

                <div className="sm:col-span-2">
                  <Magnetic strength={0.12} className="inline-block">
                    <button
                      type="submit"
                      disabled={formState === "submitting"}
                      className="group inline-flex items-center gap-3 rounded-full bg-ink py-4 pl-7 pr-6 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-ink/85 disabled:cursor-wait disabled:opacity-60"
                    >
                      {formState === "submitting" ? "Sending…" : "Send message"}
                      <svg aria-hidden className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
                    </button>
                  </Magnetic>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-6 border-t border-line pt-8 text-sm text-ink-3 md:mt-36 md:flex-row md:items-center md:justify-between">
          <span>&copy; {new Date().getFullYear()} Koshal Joshi · Jaipur, India</span>
          <div className="flex gap-6">
            <a href="https://www.linkedin.com/in/koushal-joshi-222692377" target="_blank" rel="noopener noreferrer" className="link-draw hover:text-ink">LinkedIn</a>
            <a href="https://www.instagram.com/koshal__joshi__06?stkn=MWFzazEwZnl6NDhtNA==" target="_blank" rel="noopener noreferrer" className="link-draw hover:text-ink">Instagram</a>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="link-draw hover:text-ink">WhatsApp</a>
            <a href="#home" className="link-draw text-ink">Back to top</a>
          </div>
        </div>
      </div>
      <div ref={nameRef} aria-hidden className="overflow-hidden px-3 pb-6 pt-2 md:px-6 md:pb-8">
        <motion.p style={{ y: nameY, whiteSpace: "nowrap" }} className="display text-center text-[14.6vw] leading-[1] tracking-[-0.05em] text-ink">
          Koshal Joshi
        </motion.p>
      </div>
    </footer>
  );
}
