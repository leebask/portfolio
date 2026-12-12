import { useLenis } from "lenis/react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { profile, sections } from "../data/profile";
import { cn } from "../lib/cn";

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const lenis = useLenis();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  const go = (id: string) => lenis?.scrollTo(`#${id}`, { offset: -72 });

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-ink/75 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <button
          onClick={() => lenis?.scrollTo(0)}
          className="flex items-center gap-2.5 font-medium"
        >
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-signal" />
          </span>
          {profile.name}
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => go(s.id)}
                className="rounded-full px-3.5 py-1.5 text-sm text-mute transition-colors hover:bg-white/5 hover:text-paper"
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={onOpenPalette}
          className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-mute transition-colors hover:border-mute hover:text-paper"
          aria-label="Mở bảng lệnh"
        >
          <kbd className="hidden font-mono md:inline">⌘K</kbd>
          <span>menu</span>
        </button>
      </nav>
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-px origin-left bg-signal/70"
      />
    </header>
  );
}
